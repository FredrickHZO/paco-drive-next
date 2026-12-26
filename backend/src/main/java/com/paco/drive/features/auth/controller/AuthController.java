package com.paco.drive.features.auth.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.enums.SuccessCode;
import com.paco.drive.features.auth.dto.request.DtoLoginRequest;
import com.paco.drive.features.auth.dto.response.DtoSessionResponse;
import com.paco.drive.features.auth.facade.AuthFacade;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import lombok.RequiredArgsConstructor;

/**
 * Endpoints of the contract tag {@code Auth}.
 */
@Path("/auth")
@Produces(MediaType.APPLICATION_JSON)
@RequiredArgsConstructor
public class AuthController {

    private final AuthFacade authFacade;

    @POST
    @Path("/login")
    @Consumes(MediaType.APPLICATION_JSON)
    public ApiResult<DtoSessionResponse> login(@Valid @NotNull DtoLoginRequest request) {
        DtoSessionResponse response = authFacade.login(request);
        return ApiResult.of(SuccessCode.LOGGED_IN, response);
    }
}
