package com.paco.drive.common.error;

import com.paco.drive.common.enums.ErrorCode;
import java.time.Duration;

/**
 * RATE_LIMITED with Retry-After in seconds (contract). Shared by every rate limit: login, /me/password, public links.
 */
public class RateLimitedPacoException extends PacoException {

    private static final String RETRY_AFTER = "Retry-After";

    public RateLimitedPacoException(Duration retryAfter) {
        super(ErrorCode.RATE_LIMITED);
        String seconds = String.valueOf(retryAfter.toSeconds());
        withResponseHeader(RETRY_AFTER, seconds);
    }
}
