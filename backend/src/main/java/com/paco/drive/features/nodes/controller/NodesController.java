package com.paco.drive.features.nodes.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.enums.SuccessCodeEnum;
import com.paco.drive.common.security.WritePermissionRequired;
import com.paco.drive.features.nodes.dto.request.DtoCreateFolderRequest;
import com.paco.drive.features.nodes.dto.request.DtoUpdateNodeRequest;
import com.paco.drive.features.nodes.dto.response.DtoNodeChangeResponse;
import com.paco.drive.features.nodes.dto.response.DtoNodeDetailResponse;
import com.paco.drive.features.nodes.dto.response.DtoNodeResponse;
import com.paco.drive.features.nodes.facade.NodesFacade;
import jakarta.ws.rs.DefaultValue;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.PATCH;
import jakarta.ws.rs.POST;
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

    /** A subfolder; when the name is taken it gets the next free one (FOLDER_CREATED_RENAMED, with requestedName). */
    @POST
    @Path("/{nodeId}/children")
    @WritePermissionRequired
    public ApiResult<DtoNodeChangeResponse> createFolder(@PathParam("nodeId") String nodeId, @Valid @NotNull DtoCreateFolderRequest request) {
        DtoNodeChangeResponse response = nodesFacade.createFolder(nodeId, request);
        if (response.getRequestedName() != null) {
            return ApiResult.of(SuccessCodeEnum.FOLDER_CREATED_RENAMED, response);
        }

        return ApiResult.of(SuccessCodeEnum.FOLDER_CREATED, response);
    }

    /** Rename and/or move within the caller's space; a taken name gets the next free one (NODE_UPDATED_RENAMED). */
    @PATCH
    @Path("/{nodeId}")
    @WritePermissionRequired
    public ApiResult<DtoNodeChangeResponse> updateNode(@PathParam("nodeId") String nodeId, @Valid @NotNull DtoUpdateNodeRequest request) {
        DtoNodeChangeResponse response = nodesFacade.updateNode(nodeId, request);
        if (response.getRequestedName() != null) {
            return ApiResult.of(SuccessCodeEnum.NODE_UPDATED_RENAMED, response);
        }

        return ApiResult.of(SuccessCodeEnum.NODE_UPDATED, response);
    }
}
