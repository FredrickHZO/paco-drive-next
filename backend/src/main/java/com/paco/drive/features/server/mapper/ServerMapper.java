package com.paco.drive.features.server.mapper;

import com.paco.drive.common.api.ApiVersion;
import com.paco.drive.common.config.PacoConfig;
import com.paco.drive.features.server.dto.response.DtoServerInfoResponse;
import jakarta.enterprise.context.ApplicationScoped;

/**
 * Hand-written conversions of the server feature into its response DTOs.
 */
@ApplicationScoped
public class ServerMapper {

    public DtoServerInfoResponse toServerInfoResponse(PacoConfig.Server settings) {
        DtoServerInfoResponse response = new DtoServerInfoResponse();
        response.setApiVersion(ApiVersion.CURRENT);
        response.setPhase(settings.phase());
        response.setMaxFileSizeBytes(settings.maxFileSizeBytes());
        response.setUploadChunkMaxBytes(settings.uploadChunkMaxBytes());
        response.setPublicOrigin(settings.publicOrigin());

        return response;
    }
}
