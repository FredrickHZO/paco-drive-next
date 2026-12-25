package com.paco.drive.features.server.facade;

import com.paco.drive.common.config.PacoConfig;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.server.dto.response.DtoServerInfoResponse;
import com.paco.drive.features.server.mapper.ServerMapper;
import com.paco.drive.features.server.service.ServerInfoService;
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

    private final ServerInfoService serverInfoService;
    private final ServerMapper serverMapper;

    /** {@code GET /server}. */
    public DtoServerInfoResponse getServerInfo() {
        PacoConfig.Server settings = serverInfoService.getServerSettings();
        DtoServerInfoResponse response = serverMapper.toServerInfoResponse(settings);

        return response;
    }
}
