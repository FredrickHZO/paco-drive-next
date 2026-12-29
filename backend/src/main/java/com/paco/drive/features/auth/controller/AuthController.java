package com.paco.drive.features.auth.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.enums.SuccessCode;
import com.paco.drive.common.security.PublicEndpoint;
import com.paco.drive.features.auth.dto.request.DtoLoginRequest;
import com.paco.drive.features.auth.dto.response.DtoSessionResponse;
import com.paco.drive.features.auth.facade.AuthFacade;
import io.vertx.core.http.Cookie;
import io.vertx.core.http.CookieSameSite;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.HttpHeaders;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.RestResponse;

/**
 * Endpoints of the contract tag {@code Auth}.
 */
@Path("/auth")
@Produces(MediaType.APPLICATION_JSON)
@RequiredArgsConstructor
public class AuthController {

    private static final String REFRESH_COOKIE = "paco_refresh";
    private static final String REFRESH_COOKIE_PATH = "/api/v1/auth";

    private final AuthFacade authFacade;
    private final Clock clock;

    @POST
    @Path("/login")
    @PublicEndpoint
    @Consumes(MediaType.APPLICATION_JSON)
    public RestResponse<ApiResult<DtoSessionResponse>> login(@Valid @NotNull DtoLoginRequest request) {
        DtoSessionResponse response = authFacade.login(request);
        ApiResult<DtoSessionResponse> result = ApiResult.of(SuccessCode.LOGGED_IN, response);

        if (response.getCookieRefreshToken() == null) {
            return RestResponse.ok(result);
        }

        String cookie = refreshCookie(response.getCookieRefreshToken(), response.getRefreshTokenExpiresAt());
        return RestResponse.ResponseBuilder.ok(result).header(HttpHeaders.SET_COOKIE, cookie).build();
    }

    // Max-Age matches refreshTokenExpiresAt (contract). Vert.x writes RFC 6265 cookies; JAX-RS NewCookie adds a legacy Version.
    private String refreshCookie(String refreshToken, Instant expiresAt) {
        Instant now = clock.instant();
        long maxAgeSeconds = Duration.between(now, expiresAt).toSeconds();

        Cookie cookie = Cookie
            .cookie(REFRESH_COOKIE, refreshToken)
            .setPath(REFRESH_COOKIE_PATH)
            .setMaxAge(maxAgeSeconds)
            .setHttpOnly(true)
            .setSecure(true)
            .setSameSite(CookieSameSite.STRICT);
        return cookie.encode();
    }
}
