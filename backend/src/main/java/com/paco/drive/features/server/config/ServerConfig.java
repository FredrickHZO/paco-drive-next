package com.paco.drive.features.server.config;

import jakarta.enterprise.context.ApplicationScoped;
import lombok.Getter;
import org.eclipse.microprofile.config.inject.ConfigProperty;

/**
 * Values reported by {@code GET /server}.
 */
@Getter
@ApplicationScoped
public class ServerConfig {

    /** Highest delivery phase this server implements (1 to 5). */
    @ConfigProperty(name = "paco.server.phase")
    int phase;

    /** Maximum file size accepted by uploads, in bytes. */
    @ConfigProperty(name = "paco.server.max-file-size-bytes")
    long maxFileSizeBytes;

    /** Largest PATCH body clients should send, in bytes. */
    @ConfigProperty(name = "paco.server.upload-chunk-max-bytes")
    long uploadChunkMaxBytes;

    /** Origin used in shared link URLs. */
    @ConfigProperty(name = "paco.server.public-origin")
    String publicOrigin;
}
