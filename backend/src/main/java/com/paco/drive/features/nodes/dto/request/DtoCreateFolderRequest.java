package com.paco.drive.features.nodes.dto.request;

import com.paco.drive.common.validation.NodeName;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * Body of {@code POST /nodes/{nodeId}/children}.
 */
@Data
public class DtoCreateFolderRequest {

    @NotNull
    @NodeName
    private String name;
}
