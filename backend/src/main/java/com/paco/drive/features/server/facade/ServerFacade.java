package com.paco.drive.features.server.facade;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.server.config.ServerConfig;
import com.paco.drive.features.server.dto.response.DtoServerInfoResponse;
import com.paco.drive.features.server.mapper.ServerMapper;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;

/**
 * Orchestrates the server feature's services, then maps the result into the response DTO as its last step.
 * One method per endpoint, no business logic.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class ServerFacade {

    private final ServerConfig serverConfig;
    private final ServerMapper serverMapper;

    /** {@code GET /server}. */
    public DtoServerInfoResponse getServerInfo() {
        DtoServerInfoResponse response = serverMapper.toServerInfoResponse(serverConfig);
        return response;
    }
}
