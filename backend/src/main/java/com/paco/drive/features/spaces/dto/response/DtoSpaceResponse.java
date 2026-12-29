package com.paco.drive.features.spaces.dto.response;

import lombok.Data;

/**
 * One account's private storage (contract schema {@code Space}).
 */
@Data
public class DtoSpaceResponse {

    private String id;
    private String ownerId;
    private String ownerDisplayName;
    private String rootFolderId;

    /** Null means unlimited (the admin's space only): written as null, never left out. */
    private Long quotaBytes;

    private long usedBytes;
}
