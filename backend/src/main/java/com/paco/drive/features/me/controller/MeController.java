package com.paco.drive.features.me.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.enums.SuccessCodeEnum;
import com.paco.drive.features.me.dto.request.DtoChangePasswordRequest;
import com.paco.drive.features.me.dto.response.DtoAccountResponse;
import com.paco.drive.features.me.facade.MeFacade;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import lombok.RequiredArgsConstructor;

/**
 * Endpoints of the contract tag {@code Me}.
 */
@Path("/me")
@Produces(MediaType.APPLICATION_JSON)
@RequiredArgsConstructor
public class MeController {

    private final MeFacade meFacade;

    @GET
    public ApiResult<DtoAccountResponse> getMe() {
        DtoAccountResponse response = meFacade.getMe();
        return ApiResult.of(SuccessCodeEnum.OK, response);
    }

    @PUT
    @Path("/password")
    @Consumes(MediaType.APPLICATION_JSON)
    public ApiResult<Void> changePassword(@Valid @NotNull DtoChangePasswordRequest request) {
        meFacade.changePassword(request);
        return ApiResult.of(SuccessCodeEnum.PASSWORD_CHANGED, null);
    }
}
