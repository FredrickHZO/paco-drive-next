package com.paco.drive.features.auth.mapper;

import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.auth.dto.response.DtoSessionResponse;
import com.paco.drive.features.auth.entity.SessionEntity;
import com.paco.drive.features.auth.enums.RefreshTokenTransport;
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

    public DtoSessionResponse toSessionResponse(String accessToken, Instant accessTokenExpiresAt) {
        DtoSessionResponse response = new DtoSessionResponse();
        response.setAccessToken(accessToken);
        response.setAccessTokenExpiresAt(accessTokenExpiresAt);
        return response;
    }
}
