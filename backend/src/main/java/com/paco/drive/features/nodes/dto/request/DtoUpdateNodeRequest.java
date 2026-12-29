package com.paco.drive.features.nodes.dto.request;

import com.paco.drive.common.validation.NodeName;
import lombok.Data;

/**
 * Body of {@code PATCH /nodes/{nodeId}}: a new name, a destination folder, both or neither.
 */
@Data
public class DtoUpdateNodeRequest {

    @NodeName
    private String name;

    /** The destination folder; absent keeps the node where it is. */
    private String parentId;
}
