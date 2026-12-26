package com.paco.drive.features.server.mapper;

import com.paco.drive.common.api.ApiVersion;
import com.paco.drive.features.server.config.ServerConfig;
import com.paco.drive.features.server.dto.response.DtoServerInfoResponse;
import jakarta.enterprise.context.ApplicationScoped;

/**
 * Hand-written conversions of the server feature into its response DTOs.
 */
@ApplicationScoped
public class ServerMapper {

    public DtoServerInfoResponse toServerInfoResponse(ServerConfig config) {
        DtoServerInfoResponse response = new DtoServerInfoResponse();
        response.setApiVersion(ApiVersion.CURRENT);
        response.setPhase(config.getPhase());
        response.setMaxFileSizeBytes(config.getMaxFileSizeBytes());
        response.setUploadChunkMaxBytes(config.getUploadChunkMaxBytes());
        response.setPublicOrigin(config.getPublicOrigin());
        return response;
    }
}
