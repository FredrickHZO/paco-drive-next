package com.paco.drive.features.uploads.model;

import java.time.Instant;
import lombok.Data;

/**
 * What a tus POST /uploads answers with: Location and Upload-Expires.
 */
@Data
public class StartedUpload {

    private String url;
    private Instant expiresAt;
}
