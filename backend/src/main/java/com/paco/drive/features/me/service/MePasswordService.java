package com.paco.drive.features.me.service;

import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.ratelimit.FailureRateLimiter;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.repository.AccountRepository;
import com.paco.drive.features.me.config.MeConfig;
import com.paco.drive.infrastructure.crypto.Argon2idPasswordHasher;
import jakarta.annotation.PostConstruct;
import jakarta.enterprise.context.ApplicationScoped;
import java.text.Normalizer;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;

/**
 * Changing your own password: the per-account limit on wrong current passwords (only CURRENT_PASSWORD_INVALID counts,
 * a change clears it), checking the current password, and storing the new one.
 */
@Logged
@JBossLog
@ApplicationScoped
@RequiredArgsConstructor
public class MePasswordService {

    private final AccountRepository accountRepository;
    private final Argon2idPasswordHasher passwordHasher;
    private final MeConfig meConfig;

    private FailureRateLimiter wrongCurrentPasswords;

    @PostConstruct
    void createLimiter() {
        wrongCurrentPasswords = new FailureRateLimiter(meConfig.getPasswordMaxFailures(), meConfig.getPasswordFailureWindow());
    }

    /** RATE_LIMITED, even with the right current password, once the account has too many wrong ones. */
    public void requireNotLimited(AccountEntity account) {
        wrongCurrentPasswords.requireNotLimited(account.getId());
    }

    /** A wrong current password counts toward the limit and answers CURRENT_PASSWORD_INVALID. */
    public void requireCurrentPassword(AccountEntity account, String currentPassword) {
        String normalized = Normalizer.normalize(currentPassword, Normalizer.Form.NFC);
        boolean matches = passwordHasher.verify(account.getPasswordHash(), normalized);
        if (matches) {
            return;
        }

        wrongCurrentPasswords.recordFailure(account.getId());
        throw new PacoException(ErrorCode.CURRENT_PASSWORD_INVALID);
    }

    /**
     * Stores the new password and bumps the signing epoch, so every signed URL issued to the account stops working.
     * Ending the other sessions is the caller's next step.
     */
    public void changePassword(AccountEntity account, String newPassword) {
        String normalized = Normalizer.normalize(newPassword, Normalizer.Form.NFC);
        String passwordHash = passwordHasher.hash(normalized);

        account.setPasswordHash(passwordHash);
        account.setSigningEpoch(account.getSigningEpoch() + 1);
        accountRepository.persist(account);

        wrongCurrentPasswords.reset(account.getId());
        log.infof("Password changed for account %s", account.getId());
    }
}
