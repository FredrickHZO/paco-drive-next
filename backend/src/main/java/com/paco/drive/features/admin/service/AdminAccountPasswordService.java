package com.paco.drive.features.admin.service;

import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.enums.AccountRoleEnum;
import com.paco.drive.features.admin.repository.AccountRepository;
import com.paco.drive.infrastructure.crypto.Argon2idPasswordHasher;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;

/**
 * Storing a new password, the one way for both PUT /me/password and the admin's reset: a new password always bumps the
 * signing epoch, so every signed URL issued to the account stops working. Ending sessions is the caller's next step.
 */
@Logged
@JBossLog
@ApplicationScoped
@RequiredArgsConstructor
public class AdminAccountPasswordService {

    private final AccountRepository accountRepository;
    private final Argon2idPasswordHasher passwordHasher;

    public void setPassword(AccountEntity account, String newPassword) {
        String passwordHash = passwordHasher.hash(newPassword);

        account.setPasswordHash(passwordHash);
        account.setSigningEpoch(account.getSigningEpoch() + 1);
        accountRepository.persist(account);

        log.infof("Password set for account %s", account.getId());
    }

    /** The admin's own password changes only through /me/password, which needs the current one (ADMIN_IMMUTABLE). */
    public void requireResettable(AccountEntity account) {
        if (account.getRole() == AccountRoleEnum.ADMIN) {
            throw new PacoException(ErrorCodeEnum.ADMIN_IMMUTABLE);
        }
    }
}
