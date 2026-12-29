package com.paco.drive.features.server.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.enums.SuccessCodeEnum;
import com.paco.drive.common.security.PublicEndpoint;
import com.paco.drive.features.server.dto.response.DtoServerInfoResponse;
import com.paco.drive.features.server.facade.ServerFacade;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import lombok.RequiredArgsConstructor;

/**
 * Endpoints of the contract tag {@code Server}.
 */
@Path("/server")
@Produces(MediaType.APPLICATION_JSON)
@RequiredArgsConstructor
public class ServerController {

    private final ServerFacade serverFacade;

    /** {@code GET /server}: API version, delivery phase and upload limits. Public. */
    @GET
    @PublicEndpoint
    public ApiResult<DtoServerInfoResponse> getServerInfo() {
        DtoServerInfoResponse response = serverFacade.getServerInfo();

        return ApiResult.of(SuccessCodeEnum.OK, response);
    }
}
