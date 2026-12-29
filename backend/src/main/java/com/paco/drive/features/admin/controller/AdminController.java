package com.paco.drive.features.admin.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.enums.SuccessCode;
import com.paco.drive.common.security.AdminOnly;
import com.paco.drive.features.admin.dto.response.DtoUserResponse;
import com.paco.drive.features.admin.facade.AdminFacade;
import jakarta.ws.rs.GET;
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
        return ApiResult.of(SuccessCode.OK, response);
    }

    /** Accounts in username order, a page at a time: follow nextCursor until it is null. */
    @GET
    @Path("/users")
    public ApiResult<DtoPageResponse<DtoUserResponse>> listUsers(@RestQuery String cursor, @RestQuery Integer limit) {
        DtoPageResponse<DtoUserResponse> response = adminFacade.listUsers(cursor, limit);
        return ApiResult.of(SuccessCode.OK, response);
    }
}
