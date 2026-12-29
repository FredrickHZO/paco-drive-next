package com.paco.drive.common.error;

import com.paco.drive.common.enums.ErrorCode;
import jakarta.ws.rs.core.HttpHeaders;
import java.time.Duration;

/**
 * RATE_LIMITED with Retry-After in seconds (contract). Shared by every rate limit: login, /me/password, public links.
 */
public class RateLimitedPacoException extends PacoException {

    public RateLimitedPacoException(Duration retryAfter) {
        super(ErrorCode.RATE_LIMITED);
        String seconds = String.valueOf(retryAfter.toSeconds());
        withResponseHeader(HttpHeaders.RETRY_AFTER, seconds);
    }
}
