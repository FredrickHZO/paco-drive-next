package com.paco.drive.features.nodes.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

/**
 * A node that was created, renamed, moved or restored (contract schema {@code NodeChange}).
 */
@Data
public class DtoNodeChangeResponse {

    private DtoNodeResponse node;

    /** Only after an auto-rename: the name asked for, in NFC; node.name is the name used. Left out otherwise. */
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String requestedName;
}
