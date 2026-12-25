package com.paco.drive.features.server.dto.response;

import lombok.Data;

/**
 * The {@code data} of {@code GET /server} (contract schema {@code ServerInfo}).
 */
@Data
public class DtoServerInfoResponse {

    private String apiVersion;
    private int phase;
    private long maxFileSizeBytes;
    private long uploadChunkMaxBytes;
    private String publicOrigin;
}
