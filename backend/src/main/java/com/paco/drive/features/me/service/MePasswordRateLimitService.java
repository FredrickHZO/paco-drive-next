package com.paco.drive.features.me.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.ratelimit.FailureRateLimiter;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.me.config.MeConfig;
import jakarta.annotation.PostConstruct;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;

/**
 * The limit on PUT /me/password (contract): wrong current passwords per account; only CURRENT_PASSWORD_INVALID counts,
 * and a password change clears it. A limited account gets RATE_LIMITED even with the right current password.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class MePasswordRateLimitService {

    private final MeConfig meConfig;

    private FailureRateLimiter wrongCurrentPasswords;

    @PostConstruct
    void createLimiter() {
        wrongCurrentPasswords = new FailureRateLimiter(meConfig.getPasswordMaxFailures(), meConfig.getPasswordFailureWindow());
    }

    public void requireNotLimited(AccountEntity account) {
        wrongCurrentPasswords.requireNotLimited(account.getId());
    }

    public void recordFailure(AccountEntity account) {
        wrongCurrentPasswords.recordFailure(account.getId());
    }

    public void recordSuccess(AccountEntity account) {
        wrongCurrentPasswords.reset(account.getId());
    }
}
