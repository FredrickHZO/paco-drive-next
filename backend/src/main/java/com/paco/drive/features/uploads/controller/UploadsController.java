package com.paco.drive.features.uploads.controller;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.api.HeaderNames;
import com.paco.drive.common.api.TusEndpoint;
import com.paco.drive.common.enums.SuccessCodeEnum;
import com.paco.drive.common.security.PublicEndpoint;
import com.paco.drive.common.security.WritePermissionRequired;
import com.paco.drive.features.uploads.dto.response.DtoUploadResponse;
import com.paco.drive.features.uploads.facade.UploadsFacade;
import com.paco.drive.features.uploads.model.StartedUpload;
import com.paco.drive.features.uploads.tus.TusResponses;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.HeaderParam;
import jakarta.ws.rs.OPTIONS;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.RestQuery;

/**
 * Uploads through tus 1.0.0: resumable, a chunk at a time.
 */
@Path("/uploads")
@RequiredArgsConstructor
public class UploadsController {

    private final UploadsFacade uploadsFacade;

    /** tus discovery: version, extensions, the largest file, checksum algorithms. Public, like tus requires. */
    @OPTIONS
    @PublicEndpoint
    @TusEndpoint
    public Response discover() {
        long maxFileSizeBytes = uploadsFacade.maxFileSizeBytes();
        return TusResponses.discovery(maxFileSizeBytes);
    }

    /** tus creation: reserves the quota and the disk for the whole file; then HEAD and PATCH on Location. */
    @POST
    @TusEndpoint
    @WritePermissionRequired
    public Response startUpload(
        @HeaderParam(HeaderNames.UPLOAD_CONCAT) String concat,
        @HeaderParam(HeaderNames.UPLOAD_DEFER_LENGTH) String deferLength,
        @HeaderParam(HeaderNames.UPLOAD_LENGTH) String length,
        @HeaderParam(HeaderNames.UPLOAD_METADATA) String metadata
    ) {
        StartedUpload started = uploadsFacade.startUpload(concat, deferLength, length, metadata);
        return TusResponses.created(started);
    }

    /** The caller's incomplete uploads, newest first: to resume or cancel them from any device. */
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public ApiResult<DtoPageResponse<DtoUploadResponse>> listUploads(@RestQuery String cursor, @RestQuery Integer limit) {
        DtoPageResponse<DtoUploadResponse> response = uploadsFacade.listUploads(cursor, limit);
        return ApiResult.of(SuccessCodeEnum.OK, response);
    }
}
