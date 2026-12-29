package com.paco.drive.features.auth.facade;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.security.ISessionVerifier;
import com.paco.drive.common.security.VerifiedSession;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.auth.dto.request.DtoLoginRequest;
import com.paco.drive.features.auth.dto.response.DtoSessionResponse;
import com.paco.drive.features.auth.entity.SessionEntity;
import com.paco.drive.features.auth.mapper.AuthMapper;
import com.paco.drive.features.auth.service.AuthAccessTokenService;
import com.paco.drive.features.auth.service.AuthCredentialsService;
import com.paco.drive.features.auth.service.AuthRefreshTokenService;
import com.paco.drive.features.auth.service.AuthSessionService;
import com.paco.drive.features.me.dto.response.DtoAccountResponse;
import com.paco.drive.features.me.mapper.MeMapper;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.service.SpacesQuotaService;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import java.time.Clock;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class AuthFacade implements ISessionVerifier {

    private final AuthCredentialsService authCredentialsService;
    private final AuthSessionService authSessionService;
    private final AuthAccessTokenService authAccessTokenService;
    private final AuthRefreshTokenService authRefreshTokenService;
    private final SpacesQuotaService spacesQuotaService;
    private final AuthMapper authMapper;
    private final MeMapper meMapper;
    private final Clock clock;

    @Transactional
    public DtoSessionResponse login(DtoLoginRequest request) {
        Instant now = clock.instant();
        AccountEntity account = authCredentialsService.check(request.getUsername(), request.getPassword());
        SessionEntity session = authSessionService.login(account, request.getRefreshTokenTransport(), request.getDeviceName(), now);

        // Whole seconds, like the expiry inside the token.
        Instant accessTokenExpiresAt = now.plus(AuthAccessTokenService.LIFETIME).truncatedTo(ChronoUnit.SECONDS);
        String accessToken = authAccessTokenService.issue(session, accessTokenExpiresAt);

        Instant refreshTokenExpiresAt = now.plus(AuthRefreshTokenService.LIFETIME).truncatedTo(ChronoUnit.SECONDS);
        String refreshToken = authRefreshTokenService.issue(session, now, refreshTokenExpiresAt);

        SpaceEntity space = spacesQuotaService.findOwnedBy(account);
        long usedBytes = spacesQuotaService.usedBytes(space, now);

        DtoAccountResponse accountResponse = meMapper.toAccountResponse(account, space, usedBytes);
        DtoSessionResponse response = authMapper.toSessionResponse(accessToken, accessTokenExpiresAt, refreshToken, refreshTokenExpiresAt, session.getTransport(), accountResponse);
        return response;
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
}
