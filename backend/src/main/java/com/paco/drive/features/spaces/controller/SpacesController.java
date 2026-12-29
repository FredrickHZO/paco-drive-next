package com.paco.drive.features.spaces.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.api.DtoListResponse;
import com.paco.drive.common.enums.SuccessCodeEnum;
import com.paco.drive.features.spaces.dto.response.DtoSpaceResponse;
import com.paco.drive.features.spaces.facade.SpacesFacade;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import lombok.RequiredArgsConstructor;

/**
 * Endpoints of the contract tag {@code Spaces}.
 */
@Path("/spaces")
@Produces(MediaType.APPLICATION_JSON)
@RequiredArgsConstructor
public class SpacesController {

    private final SpacesFacade spacesFacade;

    @GET
    public ApiResult<DtoListResponse<DtoSpaceResponse>> listSpaces() {
        DtoListResponse<DtoSpaceResponse> response = spacesFacade.listSpaces();
        return ApiResult.of(SuccessCodeEnum.OK, response);
    }

    @GET
    @Path("/{spaceId}")
    public ApiResult<DtoSpaceResponse> getSpace(@PathParam("spaceId") String spaceId) {
        DtoSpaceResponse response = spacesFacade.getSpace(spaceId);
        return ApiResult.of(SuccessCodeEnum.OK, response);
    }
}
