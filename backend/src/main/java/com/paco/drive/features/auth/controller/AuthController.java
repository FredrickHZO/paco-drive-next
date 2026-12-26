package com.paco.drive.features.auth.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.features.auth.dto.request.DtoLoginRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

/**
 * Endpoints of the contract tag {@code Auth}.
 */
@Path("/auth")
@Produces(MediaType.APPLICATION_JSON)
public class AuthController {

    @POST
    @Path("/login")
    @Consumes(MediaType.APPLICATION_JSON)
    public ApiResult<Void> login(@Valid @NotNull DtoLoginRequest request) {
        // Provisional until the credentials step: only the body checks above are real.
        throw new PacoException(ErrorCode.INVALID_CREDENTIALS);
    }
}
