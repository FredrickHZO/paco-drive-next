package com.paco.drive.features.uploads.controller;

import com.paco.drive.common.api.TusEndpoint;
import com.paco.drive.common.security.PublicEndpoint;
import com.paco.drive.features.uploads.facade.UploadsFacade;
import com.paco.drive.features.uploads.tus.TusResponses;
import jakarta.ws.rs.OPTIONS;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.core.Response;
import lombok.RequiredArgsConstructor;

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
}
