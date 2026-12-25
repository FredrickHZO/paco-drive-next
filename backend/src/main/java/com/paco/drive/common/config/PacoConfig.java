package com.paco.drive.common.config;

import io.smallrye.config.ConfigMapping;

/**
 * Typed configuration under the {@code paco.*} prefix of {@code application.properties}.
 */
@ConfigMapping(prefix = "paco")
public interface PacoConfig {

    Server server();

    /**
     * Values reported by {@code GET /server}.
     */
    interface Server {

        /** Highest delivery phase this server implements (1 to 5). */
        int phase();

        /** Maximum file size accepted by uploads, in bytes. */
        long maxFileSizeBytes();

        /** Largest PATCH body clients should send, in bytes. */
        long uploadChunkMaxBytes();

        /** Origin used in shared link URLs. */
        String publicOrigin();
    }
}
