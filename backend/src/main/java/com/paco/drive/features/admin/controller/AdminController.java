package com.paco.drive.features.admin.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.enums.SuccessCodeEnum;
import com.paco.drive.common.security.AdminOnly;
import com.paco.drive.features.admin.dto.request.DtoCreateUserRequest;
import com.paco.drive.features.admin.dto.request.DtoResetPasswordRequest;
import com.paco.drive.features.admin.dto.request.DtoUpdateSettingsRequest;
import com.paco.drive.features.admin.dto.request.DtoUpdateUserRequest;
import com.paco.drive.features.admin.dto.response.DtoSettingsResponse;
import com.paco.drive.features.admin.dto.response.DtoUserResponse;
import com.paco.drive.features.admin.facade.AdminFacade;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.PATCH;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.RestQuery;

/**
 * Endpoints of the contract tag {@code Admin}: all of them admin only.
 */
@AdminOnly
@Path("/admin")
@Produces(MediaType.APPLICATION_JSON)
@RequiredArgsConstructor
public class AdminController {

    private final AdminFacade adminFacade;

    @GET
    @Path("/users/{userId}")
    public ApiResult<DtoUserResponse> getUser(@PathParam("userId") String userId) {
        DtoUserResponse response = adminFacade.getUser(userId);
        return ApiResult.of(SuccessCodeEnum.OK, response);
    }

    /** Accounts in username order, a page at a time: follow nextCursor until it is null. */
    @GET
    @Path("/users")
    public ApiResult<DtoPageResponse<DtoUserResponse>> listUsers(@RestQuery String cursor, @RestQuery Integer limit) {
        DtoPageResponse<DtoUserResponse> response = adminFacade.listUsers(cursor, limit);
        return ApiResult.of(SuccessCodeEnum.OK, response);
    }

    @POST
    @Path("/users")
    @Consumes(MediaType.APPLICATION_JSON)
    public ApiResult<DtoUserResponse> createUser(@Valid @NotNull DtoCreateUserRequest request) {
        DtoUserResponse response = adminFacade.createUser(request);
        return ApiResult.of(SuccessCodeEnum.USER_CREATED, response);
    }

    @PATCH
    @Path("/users/{userId}")
    @Consumes(MediaType.APPLICATION_JSON)
    public ApiResult<DtoUserResponse> updateUser(@PathParam("userId") String userId, @Valid @NotNull DtoUpdateUserRequest request) {
        DtoUserResponse response = adminFacade.updateUser(userId, request);
        return ApiResult.of(SuccessCodeEnum.USER_UPDATED, response);
    }

    @PUT
    @Path("/users/{userId}/password")
    @Consumes(MediaType.APPLICATION_JSON)
    public ApiResult<Void> resetPassword(@PathParam("userId") String userId, @Valid @NotNull DtoResetPasswordRequest request) {
        adminFacade.resetPassword(userId, request);
        return ApiResult.of(SuccessCodeEnum.USER_PASSWORD_RESET, null);
    }

    @GET
    @Path("/settings")
    public ApiResult<DtoSettingsResponse> getSettings() {
        DtoSettingsResponse response = adminFacade.getSettings();
        return ApiResult.of(SuccessCodeEnum.OK, response);
    }

    @PATCH
    @Path("/settings")
    @Consumes(MediaType.APPLICATION_JSON)
    public ApiResult<DtoSettingsResponse> updateSettings(@Valid @NotNull DtoUpdateSettingsRequest request) {
        DtoSettingsResponse response = adminFacade.updateSettings(request);
        return ApiResult.of(SuccessCodeEnum.SETTINGS_UPDATED, response);
    }
}
