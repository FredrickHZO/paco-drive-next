package com.paco.drive.features.nodes.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

/**
 * A node with its ancestors, for breadcrumbs (contract schema {@code NodeDetail}).
 */
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
public class DtoNodeDetailResponse extends DtoNodeResponse {

    /** Folders only: the bytes of every file inside, subfolders included, except the trash. */
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Long sizeBytes;

    /** From the root folder down to the parent; empty for the root itself. */
    private List<Ancestor> ancestors;

    @Data
    public static class Ancestor {

        private String id;
        private String name;
    }
}
