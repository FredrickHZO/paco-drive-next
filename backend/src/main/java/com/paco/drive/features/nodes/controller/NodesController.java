package com.paco.drive.features.nodes.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.enums.SuccessCode;
import com.paco.drive.features.nodes.dto.response.DtoNodeDetailResponse;
import com.paco.drive.features.nodes.facade.NodesFacade;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import lombok.RequiredArgsConstructor;

/**
 * Endpoints of the contract tag {@code Nodes}.
 */
@Path("/nodes")
@Produces(MediaType.APPLICATION_JSON)
@RequiredArgsConstructor
public class NodesController {

    private final NodesFacade nodesFacade;

    /** A file or folder with its ancestors, for breadcrumbs. */
    @GET
    @Path("/{nodeId}")
    public ApiResult<DtoNodeDetailResponse> getNode(@PathParam("nodeId") String nodeId) {
        DtoNodeDetailResponse response = nodesFacade.getNode(nodeId);
        return ApiResult.of(SuccessCode.OK, response);
    }
}
