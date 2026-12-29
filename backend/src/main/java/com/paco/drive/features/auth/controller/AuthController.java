package com.paco.drive.features.auth.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.enums.SuccessCodeEnum;
import com.paco.drive.common.security.PublicEndpoint;
import com.paco.drive.features.auth.dto.request.DtoLoginRequest;
import com.paco.drive.features.auth.dto.request.DtoRefreshTokenRequest;
import com.paco.drive.features.auth.dto.response.DtoSessionResponse;
import com.paco.drive.features.auth.facade.AuthFacade;
import com.paco.drive.features.auth.service.AuthRefreshTransportService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.HttpHeaders;
import jakarta.ws.rs.core.MediaType;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.RestCookie;
import org.jboss.resteasy.reactive.RestResponse;

/**
 * Endpoints of the contract tag {@code Auth}. A null Set-Cookie value means no header: body sessions get no cookie.
 */
@Path(AuthController.PATH)
@Produces(MediaType.APPLICATION_JSON)
@RequiredArgsConstructor
public class AuthController {

    /** Also the refresh cookie's scope: the browser sends the cookie only to these endpoints. */
    public static final String PATH = "/auth";

    private final AuthFacade authFacade;

    @POST
    @Path("/login")
    @PublicEndpoint
    @Consumes(MediaType.APPLICATION_JSON)
    public RestResponse<ApiResult<DtoSessionResponse>> login(@Valid @NotNull DtoLoginRequest request) {
        DtoSessionResponse response = authFacade.login(request);
        ApiResult<DtoSessionResponse> result = ApiResult.of(SuccessCodeEnum.LOGGED_IN, response);
        return RestResponse.ResponseBuilder.ok(result).header(HttpHeaders.SET_COOKIE, response.getRefreshCookieHeader()).build();
    }

    /** Public for the bearer check: the refresh token is the credential. */
    @POST
    @Path("/refresh")
    @PublicEndpoint
    @Consumes(MediaType.APPLICATION_JSON)
    public RestResponse<ApiResult<DtoSessionResponse>> refresh(@RestCookie(AuthRefreshTransportService.COOKIE_NAME) String cookieToken, @Valid DtoRefreshTokenRequest request) {
        DtoSessionResponse response = authFacade.refresh(cookieToken, request);
        ApiResult<DtoSessionResponse> result = ApiResult.of(SuccessCodeEnum.TOKENS_REFRESHED, response);
        return RestResponse.ResponseBuilder.ok(result).header(HttpHeaders.SET_COOKIE, response.getRefreshCookieHeader()).build();
    }

    /** Public for the bearer check: the refresh token says which session ends. Always LOGGED_OUT, cookie cleared. */
    @POST
    @Path("/logout")
    @PublicEndpoint
    @Consumes(MediaType.APPLICATION_JSON)
    public RestResponse<ApiResult<Void>> logout(@RestCookie(AuthRefreshTransportService.COOKIE_NAME) String cookieToken, @Valid DtoRefreshTokenRequest request) {
        String clearedCookie = authFacade.logout(cookieToken, request);
        ApiResult<Void> result = ApiResult.of(SuccessCodeEnum.LOGGED_OUT, null);
        return RestResponse.ResponseBuilder.ok(result).header(HttpHeaders.SET_COOKIE, clearedCookie).build();
    }
}
