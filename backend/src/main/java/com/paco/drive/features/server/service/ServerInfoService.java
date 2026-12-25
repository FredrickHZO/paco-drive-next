package com.paco.drive.features.server.service;

import com.paco.drive.common.config.PacoConfig;
import com.paco.drive.common.logging.Logged;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;

/**
 * Reads the settings this server reports about itself.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class ServerInfoService {

    private final PacoConfig config;

    public PacoConfig.Server getServerSettings() {
        PacoConfig.Server settings = config.server();

        return settings;
    }
}
