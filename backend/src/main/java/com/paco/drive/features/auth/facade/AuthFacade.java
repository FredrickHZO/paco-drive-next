package com.paco.drive.features.auth.facade;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.auth.dto.request.DtoLoginRequest;
import com.paco.drive.features.auth.service.AuthCredentialsService;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class AuthFacade {

    private final AuthCredentialsService authCredentialsService;

    @Transactional
    public void login(DtoLoginRequest request) {
        // Provisional until the login is complete: only the credentials are checked.
        authCredentialsService.check(request.getUsername(), request.getPassword());
    }
}
