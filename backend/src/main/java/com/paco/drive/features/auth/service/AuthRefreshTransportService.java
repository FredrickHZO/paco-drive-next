package com.paco.drive.features.auth.service;

import com.paco.drive.common.config.HttpConfig;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.auth.controller.AuthController;
import com.paco.drive.features.auth.enums.RefreshTokenTransportEnum;
import io.vertx.core.http.Cookie;
import io.vertx.core.http.CookieSameSite;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import lombok.RequiredArgsConstructor;

/**
 * How a session's refresh token travels (contract): in the body for body sessions, only in the refresh cookie for cookie
 * sessions. Vert.x writes RFC 6265 cookies; JAX-RS NewCookie adds a legacy Version.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class AuthRefreshTransportService {

    public static final String COOKIE_NAME = "paco_refresh";

    private final HttpConfig httpConfig;
    private final Clock clock;

    /** The token for the response body: body sessions only; null for cookie sessions, so the field is left out. */
    public String bodyTokenFor(RefreshTokenTransportEnum transport, String refreshToken) {
        return switch (transport) {
            case BODY -> refreshToken;
            case COOKIE -> null;
        };
    }

    /** The cookie carrying the token: cookie sessions only; null for body sessions, which get no cookie. */
    public String setCookieFor(RefreshTokenTransportEnum transport, String refreshToken, Instant expiresAt) {
        return switch (transport) {
            case COOKIE -> setCookie(refreshToken, expiresAt);
            case BODY -> null;
        };
    }

    /** Clears the cookie: refresh failures with 401, logout. */
    public String cleared() {
        Cookie cookie = Cookie
            .cookie(COOKIE_NAME, "")
            .setPath(cookiePath())
            .setMaxAge(0)
            .setHttpOnly(true)
            .setSecure(true)
            .setSameSite(CookieSameSite.STRICT);
        return cookie.encode();
    }

    // Max-Age matches refreshTokenExpiresAt (contract), rounded down so the cookie never outlives the token.
    private String setCookie(String refreshToken, Instant expiresAt) {
        Instant now = clock.instant();
        long maxAgeSeconds = Duration.between(now, expiresAt).toSeconds();

        Cookie cookie = Cookie
            .cookie(COOKIE_NAME, refreshToken)
            .setPath(cookiePath())
            .setMaxAge(maxAgeSeconds)
            .setHttpOnly(true)
            .setSecure(true)
            .setSameSite(CookieSameSite.STRICT);
        return cookie.encode();
    }

    // The API root plus the auth controller's path (/api/v1/auth): one change in either moves the cookie with it.
    private String cookiePath() {
        String apiRootPath = httpConfig.getApiRootPath();
        return apiRootPath + AuthController.PATH;
    }
}
