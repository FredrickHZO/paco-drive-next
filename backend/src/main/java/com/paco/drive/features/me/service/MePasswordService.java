package com.paco.drive.features.me.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.repository.AccountRepository;
import com.paco.drive.features.me.error.CurrentPasswordInvalidPacoException;
import com.paco.drive.infrastructure.crypto.Argon2idPasswordHasher;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;

/**
 * Changing your own password: checking the current one and storing the new one. Its limit on wrong current passwords
 * is MePasswordRateLimitService.
 */
@Logged
@JBossLog
@ApplicationScoped
@RequiredArgsConstructor
public class MePasswordService {

    private final AccountRepository accountRepository;
    private final Argon2idPasswordHasher passwordHasher;

    public void requireCurrentPassword(AccountEntity account, String currentPassword) {
        boolean matches = passwordHasher.verify(account.getPasswordHash(), currentPassword);
        if (matches) {
            return;
        }

        throw new CurrentPasswordInvalidPacoException();
    }

    /**
     * Stores the new password and bumps the signing epoch, so every signed URL issued to the account stops working.
     * Ending the other sessions is the caller's next step.
     */
    public void changePassword(AccountEntity account, String newPassword) {
        String passwordHash = passwordHasher.hash(newPassword);

        account.setPasswordHash(passwordHash);
        account.setSigningEpoch(account.getSigningEpoch() + 1);
        accountRepository.persist(account);

        log.infof("Password changed for account %s", account.getId());
    }
}
