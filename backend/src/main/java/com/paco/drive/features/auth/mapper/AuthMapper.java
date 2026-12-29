package com.paco.drive.features.auth.mapper;

import com.paco.drive.common.security.VerifiedSession;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.enums.AccountRole;
import com.paco.drive.features.auth.dto.response.DtoSessionResponse;
import com.paco.drive.features.auth.entity.RefreshTokenEntity;
import com.paco.drive.features.auth.entity.SessionEntity;
import com.paco.drive.features.auth.enums.RefreshTokenTransport;
import com.paco.drive.features.auth.model.PresentedRefreshToken;
import com.paco.drive.features.me.dto.response.DtoAccountResponse;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;

/**
 * Builds the objects of the auth feature: new entities and the responses.
 */
@ApplicationScoped
public class AuthMapper {

    public SessionEntity toSessionEntity(
        String id, 
        AccountEntity account, 
        RefreshTokenTransport transport,
        String deviceName, 
        Instant createdAt
    ) {
        SessionEntity session = new SessionEntity();
        session.setId(id);
        session.setAccount(account);
        session.setTransport(transport);
        session.setDeviceName(deviceName);
        session.setCreatedAt(createdAt);
        return session;
    }

    public RefreshTokenEntity toRefreshTokenEntity(
        String tokenHash,
        SessionEntity session,
        Instant issuedAt,
        Instant expiresAt
    ) {
        RefreshTokenEntity refreshToken = new RefreshTokenEntity();
        refreshToken.setTokenHash(tokenHash);
        refreshToken.setSession(session);
        refreshToken.setIssuedAt(issuedAt);
        refreshToken.setExpiresAt(expiresAt);
        return refreshToken;
    }

    public DtoSessionResponse toSessionResponse(
        String accessToken,
        Instant accessTokenExpiresAt,
        String bodyRefreshToken,
        Instant refreshTokenExpiresAt,
        String refreshCookieHeader,
        DtoAccountResponse account
    ) {
        DtoSessionResponse response = new DtoSessionResponse();
        response.setAccessToken(accessToken);
        response.setAccessTokenExpiresAt(accessTokenExpiresAt);
        response.setRefreshToken(bodyRefreshToken);
        response.setRefreshTokenExpiresAt(refreshTokenExpiresAt);
        response.setAccount(account);
        response.setRefreshCookieHeader(refreshCookieHeader);
        return response;
    }

    public VerifiedSession toVerifiedSession(SessionEntity session) {
        AccountEntity account = session.getAccount();
        boolean admin = account.getRole() == AccountRole.ADMIN;
        VerifiedSession verifiedSession = new VerifiedSession();
        verifiedSession.setAccountId(account.getId());
        verifiedSession.setSessionId(session.getId());
        verifiedSession.setDeviceName(session.getDeviceName());
        verifiedSession.setAdmin(admin);
        return verifiedSession;
    }

    public PresentedRefreshToken toPresentedRefreshToken(String token, RefreshTokenTransport transport) {
        PresentedRefreshToken presented = new PresentedRefreshToken();
        presented.setToken(token);
        presented.setTransport(transport);
        return presented;
    }
}
