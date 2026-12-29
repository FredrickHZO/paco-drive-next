package com.paco.drive.features.nodes.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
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

    /** Folders only: subfolders directly inside, not counting the trash. */
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Integer folderCount;

    /** Folders only: files directly inside, not counting the trash. */
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Integer fileCount;
}
