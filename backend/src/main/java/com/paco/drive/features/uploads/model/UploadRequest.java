package com.paco.drive.features.uploads.model;

import lombok.Data;

/**
 * A tus POST /uploads, once its headers are read and valid.
 */
@Data
public class UploadRequest {

    private long length;

    /** Upload-Metadata as received. */
    private String metadata;

    /** NFC. */
    private String filename;
    private String parentId;

    /** Normalised, or null when absent or invalid. */
    private String filetype;
    private Long lastModified;

    /** Lowercase, or null. */
    private String sha256;
}
