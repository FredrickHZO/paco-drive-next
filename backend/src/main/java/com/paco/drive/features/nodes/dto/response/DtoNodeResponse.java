package com.paco.drive.features.nodes.dto.response;

import com.paco.drive.features.nodes.enums.NodeTypeEnum;
import java.time.Instant;
import lombok.Data;

/**
 * A file or a folder (contract schema {@code Node}). Folders only for now: the file fields (size, mimeType, sha256,
 * downloadUrl, thumbnail) arrive with uploads, written only for files.
 */
@Data
public class DtoNodeResponse {

    private String id;
    private NodeTypeEnum type;
    private String name;

    /** Null for a space's root folder: written as null, never left out. */
    private String parentId;

    private String spaceId;
    private String etag;
    private Instant createdAt;
    private Instant modifiedAt;
}
