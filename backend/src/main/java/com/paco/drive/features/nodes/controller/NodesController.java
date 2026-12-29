package com.paco.drive.features.nodes.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.enums.SuccessCodeEnum;
import com.paco.drive.features.nodes.dto.response.DtoNodeDetailResponse;
import com.paco.drive.features.nodes.dto.response.DtoNodeResponse;
import com.paco.drive.features.nodes.facade.NodesFacade;
import jakarta.ws.rs.DefaultValue;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.RestQuery;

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
        return ApiResult.of(SuccessCodeEnum.OK, response);
    }

    /** A folder's contents, a page at a time: folders first, then files by sort; follow nextCursor until null. */
    @GET
    @Path("/{nodeId}/children")
    public ApiResult<DtoPageResponse<DtoNodeResponse>> listChildren(
        @PathParam("nodeId") String nodeId,
        @RestQuery @DefaultValue("name") String sort,
        @RestQuery @DefaultValue("asc") String order,
        @RestQuery String cursor,
        @RestQuery Integer limit
    ) {
        DtoPageResponse<DtoNodeResponse> response = nodesFacade.listChildren(nodeId, sort, order, cursor, limit);
        return ApiResult.of(SuccessCodeEnum.OK, response);
    }
}
