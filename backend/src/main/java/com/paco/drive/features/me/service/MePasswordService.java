package com.paco.drive.features.me.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.me.error.CurrentPasswordInvalidPacoException;
import com.paco.drive.infrastructure.crypto.Argon2idPasswordHasher;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;

/**
 * Changing your own password: checking the current one. Storing the new one is AdminAccountPasswordService, shared
 * with the admin's reset; the limit on wrong current passwords is MePasswordRateLimitService.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class MePasswordService {

    private final Argon2idPasswordHasher passwordHasher;

    public void requireCurrentPassword(AccountEntity account, String currentPassword) {
        boolean matches = passwordHasher.verify(account.getPasswordHash(), currentPassword);
        if (matches) {
            return;
        }

        throw new CurrentPasswordInvalidPacoException();
    }
}
