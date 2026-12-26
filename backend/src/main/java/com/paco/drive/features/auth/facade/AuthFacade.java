package com.paco.drive.features.auth.facade;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.auth.dto.request.DtoLoginRequest;
import com.paco.drive.features.auth.service.AuthCredentialsService;
import com.paco.drive.features.auth.service.AuthSessionService;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import java.time.Clock;
import java.time.Instant;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class AuthFacade {

    private final AuthCredentialsService authCredentialsService;
    private final AuthSessionService authSessionService;
    private final Clock clock;

    @Transactional
    public void login(DtoLoginRequest request) {
        Instant now = clock.instant();
        AccountEntity account = authCredentialsService.check(request.getUsername(), request.getPassword());
        authSessionService.login(account, request.getRefreshTokenTransport(), request.getDeviceName(), now);
        // Provisional until the login is complete: no tokens are issued yet.
    }
}
