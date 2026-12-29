package com.paco.drive.features.auth.facade;

import com.paco.drive.common.api.CurrentClient;
import com.paco.drive.common.logging.LogContext;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.security.ISessionVerifier;
import com.paco.drive.common.security.VerifiedSession;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.auth.dto.request.DtoLoginRequest;
import com.paco.drive.features.auth.dto.request.DtoRefreshTokenRequest;
import com.paco.drive.features.auth.dto.response.DtoSessionResponse;
import com.paco.drive.features.auth.entity.RefreshTokenEntity;
import com.paco.drive.features.auth.entity.SessionEntity;
import com.paco.drive.features.auth.enums.SessionEndCause;
import com.paco.drive.features.auth.error.AccountDisabledPacoException;
import com.paco.drive.features.auth.error.InvalidCredentialsPacoException;
import com.paco.drive.features.auth.error.RefreshUnauthenticatedPacoException;
import com.paco.drive.features.auth.error.SessionRevokedPacoException;
import com.paco.drive.features.auth.error.TokenReusedPacoException;
import com.paco.drive.features.auth.mapper.AuthMapper;
import com.paco.drive.features.auth.model.PresentedRefreshToken;
import com.paco.drive.features.auth.service.AuthAccessTokenService;
import com.paco.drive.features.auth.service.AuthCredentialsService;
import com.paco.drive.features.auth.service.AuthLoginRateLimitService;
import com.paco.drive.features.auth.service.AuthRefreshTokenService;
import com.paco.drive.features.auth.service.AuthRefreshTransportService;
import com.paco.drive.features.auth.service.AuthSessionService;
import com.paco.drive.features.me.dto.response.DtoAccountResponse;
import com.paco.drive.features.me.mapper.MeMapper;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.service.SpacesQuotaService;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import jakarta.ws.rs.core.HttpHeaders;
import java.net.InetAddress;
import java.time.Clock;
import java.time.Instant;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class AuthFacade implements ISessionVerifier {

    private final AuthCredentialsService authCredentialsService;
    private final AuthLoginRateLimitService authLoginRateLimitService;
    private final AuthSessionService authSessionService;
    private final AuthAccessTokenService authAccessTokenService;
    private final AuthRefreshTokenService authRefreshTokenService;
    private final AuthRefreshTransportService authRefreshTransportService;
    private final SpacesQuotaService spacesQuotaService;
    private final AuthMapper authMapper;
    private final MeMapper meMapper;
    private final CurrentClient currentClient;
    private final Clock clock;

    @Transactional
    public DtoSessionResponse login(DtoLoginRequest request) {
        Instant now = clock.instant();
        InetAddress clientIp = currentClient.getAddress();
        authLoginRateLimitService.requireIpNotLimited(clientIp);

        AccountEntity account;
        try {
            account = authCredentialsService.check(request.getUsername(), request.getPassword());
        } catch (InvalidCredentialsPacoException invalid) {
            throw authLoginRateLimitService.recordInvalidCredentials(clientIp, request.getUsername(), invalid);
        } catch (AccountDisabledPacoException disabled) {
            authLoginRateLimitService.recordAccountDisabled(clientIp, request.getUsername());
            throw disabled;
        }

        authLoginRateLimitService.recordSuccess(request.getUsername());
        SessionEntity session = authSessionService.login(account, request.getRefreshTokenTransport(), request.getDeviceName(), now);
        LogContext.putSession(account.getId(), session.getId(), session.getDeviceName());

        Instant refreshTokenExpiresAt = authRefreshTokenService.calculateExpiration(now);
        String refreshToken = authRefreshTokenService.issue(session, now, refreshTokenExpiresAt);

        Instant accessTokenExpiresAt = authAccessTokenService.calculateExpiration(now);
        String accessToken = authAccessTokenService.issue(session, accessTokenExpiresAt);

        DtoSessionResponse response = buildSessionResponse(session, account, accessToken, accessTokenExpiresAt, refreshToken, refreshTokenExpiresAt, now);
        return response;
    }

    // The end of a reused session must be committed although the refresh answers with that error; every other error rolls back.
    @Transactional(dontRollbackOn = TokenReusedPacoException.class)
    public DtoSessionResponse refresh(String cookieToken, DtoRefreshTokenRequest request) {
        try {
            Instant now = clock.instant();
            PresentedRefreshToken presentedToken = authRefreshTokenService.requirePresented(cookieToken, request);
            String sessionId = authRefreshTokenService.requireSessionIdOf(presentedToken.token());
            SessionEntity session = authSessionService.lockForRefresh(sessionId, presentedToken.transport());
            LogContext.putSession(session.getAccount().getId(), session.getId(), session.getDeviceName());

            RefreshTokenEntity presented = authRefreshTokenService.findPresented(presentedToken.token());
            authRefreshTokenService.requireNotExpired(presented, now);
            authSessionService.endIfReused(session, presented, now);

            Instant refreshTokenExpiresAt = authRefreshTokenService.calculateExpiration(now);
            String refreshToken = authRefreshTokenService.rotateCurrent(session, now, refreshTokenExpiresAt);

            Instant accessTokenExpiresAt = authAccessTokenService.calculateExpiration(now);
            String accessToken = authAccessTokenService.issue(session, accessTokenExpiresAt);

            DtoSessionResponse response = buildSessionResponse(session, session.getAccount(), accessToken, accessTokenExpiresAt, refreshToken, refreshTokenExpiresAt, now);
            return response;
        } catch (RefreshUnauthenticatedPacoException | SessionRevokedPacoException exception) {
            // A 401 on refresh clears the cookie (contract).
            throw exception.withResponseHeader(HttpHeaders.SET_COOKIE, authRefreshTransportService.cleared());
        }
    }

    /**
     * Ends the session of the presented token, rotated or expired too (never a reuse). Any other token, or none, ends
     * nothing: the answer is LOGGED_OUT anyway (contract), so logout never tells whether a token is valid.
     */
    @Transactional
    public String logout(String cookieToken, DtoRefreshTokenRequest request) {
        try {
            Instant now = clock.instant();
            PresentedRefreshToken presentedToken = authRefreshTokenService.requirePresented(cookieToken, request);
            String sessionId = authRefreshTokenService.requireSessionIdOf(presentedToken.token());
            SessionEntity session = authSessionService.lockForRefresh(sessionId, presentedToken.transport());
            LogContext.putSession(session.getAccount().getId(), session.getId(), session.getDeviceName());
            authSessionService.end(session, SessionEndCause.LOGGED_OUT, now);
        } catch (RefreshUnauthenticatedPacoException | SessionRevokedPacoException nothingToEnd) {
            // Missing, unknown, sent through the other transport, or its session already ended: nothing changes.
        }

        String clearedCookie = authRefreshTransportService.cleared();
        return clearedCookie;
    }

    /** Called by AuthCleanupJob. Tokens first, so the sessions they leave without tokens go in the same run. */
    @Transactional
    public void purgeExpired(Instant now) {
        authRefreshTokenService.purgeExpired(now);
        authSessionService.purgeEnded(now);
        authSessionService.purgeAbandoned();
    }

    /** The bearer check of every protected endpoint, called by BearerAuthFilter. */
    @Override
    @Transactional
    public VerifiedSession verify(String bearerToken) {
        Instant now = clock.instant();
        String sessionId = authAccessTokenService.verifiedSessionId(bearerToken);
        SessionEntity session = authSessionService.requireLive(sessionId);
        authAccessTokenService.requireNotExpired(bearerToken, now);

        VerifiedSession verifiedSession = authMapper.toVerifiedSession(session);
        return verifiedSession;
    }

    // Login and refresh answer the same way. Reads and maps only: what an endpoint issues or writes stays in the endpoint.
    private DtoSessionResponse buildSessionResponse(
        SessionEntity session,
        AccountEntity account,
        String accessToken,
        Instant accessTokenExpiresAt,
        String refreshToken,
        Instant refreshTokenExpiresAt,
        Instant now
    ) {
        SpaceEntity space = spacesQuotaService.findOwnedBy(account);
        long usedBytes = spacesQuotaService.usedBytes(space, now);

        String bodyRefreshToken = authRefreshTransportService.bodyTokenFor(session.getTransport(), refreshToken);
        String refreshCookieHeader = authRefreshTransportService.setCookieFor(session.getTransport(), refreshToken, refreshTokenExpiresAt);

        DtoAccountResponse accountResponse = meMapper.toAccountResponse(account, space, usedBytes);
        DtoSessionResponse response = authMapper.toSessionResponse(accessToken, accessTokenExpiresAt, bodyRefreshToken, refreshTokenExpiresAt, refreshCookieHeader, accountResponse);
        return response;
    }
}
