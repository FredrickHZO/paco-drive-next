package com.paco.drive.features.uploads.facade;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.server.config.ServerConfig;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;

/**
 * The uploads endpoints (tus).
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class UploadsFacade {

    private final ServerConfig serverConfig;

    /** For OPTIONS /uploads: the largest file accepted (Tus-Max-Size), the same limit GET /server reports. */
    public long maxFileSizeBytes() {
        return serverConfig.getMaxFileSizeBytes();
    }
}
