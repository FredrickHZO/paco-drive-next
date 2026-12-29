package com.paco.drive.features.uploads.dto.response;

import java.time.Instant;
import lombok.Data;

/**
 * An incomplete upload (contract schema {@code Upload}). Every field is written, null included.
 */
@Data
public class DtoUploadResponse {

    private String id;

    /** Absolute tus URL: HEAD then PATCH to resume, DELETE to cancel. */
    private String url;

    private String filename;
    private String parentId;
    private long offset;
    private long length;
    private Instant createdAt;

    /** Null once every byte arrived. */
    private Instant expiresAt;

    private Long lastModified;
    private String filetype;
    private String sha256;
}
