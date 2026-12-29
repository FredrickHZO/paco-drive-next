package com.paco.drive.features.auth.service;

import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.error.RateLimitedPacoException;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.ratelimit.FailureRateLimiter;
import com.paco.drive.common.ratelimit.RateLimitKeys;
import com.paco.drive.features.auth.config.AuthConfig;
import com.paco.drive.features.auth.error.InvalidCredentialsPacoException;
import jakarta.annotation.PostConstruct;
import jakarta.enterprise.context.ApplicationScoped;
import java.net.InetAddress;
import java.time.Duration;
import java.time.Instant;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;

/**
 * The login limits (contract): failures per client IP and per username, where only INVALID_CREDENTIALS and
 * ACCOUNT_DISABLED count. A limited IP cannot log in at all; a limited username still logs in with the right password
 * from an IP that is not limited, so nobody can lock someone else out by guessing on purpose.
 */
@Logged
@JBossLog
@ApplicationScoped
@RequiredArgsConstructor
public class AuthLoginRateLimitService {

    private static final char ASCII_UPPERCASE_FIRST = 'A';
    private static final char ASCII_UPPERCASE_LAST = 'Z';
    private static final int ASCII_CASE_OFFSET = 'a' - 'A';

    private final AuthConfig authConfig;

    private FailureRateLimiter byIp;
    private FailureRateLimiter byUsername;

    @PostConstruct
    void createLimiters() {
        int maxFailures = authConfig.getLoginMaxFailures();
        Duration window = authConfig.getLoginFailureWindow();
        byIp = new FailureRateLimiter(maxFailures, window);
        byUsername = new FailureRateLimiter(maxFailures, window);
    }

    /** Checked before the password, so a limited IP costs no password hashing. */
    public void requireIpNotLimited(InetAddress clientIp, Instant now) {
        String ipKey = RateLimitKeys.ofIp(clientIp);
        if (!byIp.isLimited(ipKey, now)) {
            return;
        }

        Duration retryAfter = byIp.retryAfter(ipKey, now);
        throw new RateLimitedPacoException(retryAfter);
    }

    /**
     * Counts a wrong password and returns the answer to give: RATE_LIMITED when the username is already limited (that
     * attempt counts toward the IP only), otherwise the INVALID_CREDENTIALS itself.
     */
    public PacoException recordInvalidCredentials(InetAddress clientIp, String username, InvalidCredentialsPacoException failure, Instant now) {
        String ipKey = RateLimitKeys.ofIp(clientIp);
        String usernameKey = usernameKey(username);
        byIp.recordFailure(ipKey, now);

        if (byUsername.isLimited(usernameKey, now)) {
            log.warnf("Login refused: too many failures for one username, from %s", ipKey);
            Duration retryAfter = byUsername.retryAfter(usernameKey, now);
            return new RateLimitedPacoException(retryAfter);
        }

        byUsername.recordFailure(usernameKey, now);
        return failure;
    }

    /** A disabled account with the right password: counts toward both limits, and the answer stays ACCOUNT_DISABLED. */
    public void recordAccountDisabled(InetAddress clientIp, String username, Instant now) {
        String ipKey = RateLimitKeys.ofIp(clientIp);
        String usernameKey = usernameKey(username);
        byIp.recordFailure(ipKey, now);
        byUsername.recordFailure(usernameKey, now);
    }

    /** A successful login clears its username's counter; the IP's counter stays. */
    public void recordSuccess(String username) {
        String usernameKey = usernameKey(username);
        byUsername.reset(usernameKey);
    }

    // Lowercased in ASCII only (contract): other characters are kept as they are, so every submitted username has a key.
    private static String usernameKey(String username) {
        StringBuilder key = new StringBuilder(username.length());
        for (char character : username.toCharArray()) {
            boolean upper = character >= ASCII_UPPERCASE_FIRST && character <= ASCII_UPPERCASE_LAST;
            char lowered = upper ? (char) (character + ASCII_CASE_OFFSET) : character;
            key.append(lowered);
        }

        return key.toString();
    }
}
