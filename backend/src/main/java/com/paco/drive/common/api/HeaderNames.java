package com.paco.drive.common.api;

/**
 * HTTP header names the contract uses that JAX-RS HttpHeaders does not have. Standard ones (Authorization, Set-Cookie,
 * Retry-After) come from jakarta.ws.rs.core.HttpHeaders.
 */
public final class HeaderNames {

    public static final String X_FORWARDED_FOR = "X-Forwarded-For";
    public static final String X_FORWARDED_PROTO = "X-Forwarded-Proto";
    public static final String X_REQUEST_ID = "X-Request-Id";

    private HeaderNames() {}
}
