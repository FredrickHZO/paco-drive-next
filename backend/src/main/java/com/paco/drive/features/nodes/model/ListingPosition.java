package com.paco.drive.features.nodes.model;

import java.time.Instant;
import lombok.Data;

/**
 * Where a listing page starts: at the beginning of its group (first), or after a node, given by the values the
 * listing sorts on. After a folder only id and name are set; after a file, all of them.
 */
@Data
public class ListingPosition {

    private boolean first;
    private String id;
    private String name;
    private Long sizeBytes;
    private Instant modifiedAt;
    private String mimeType;
}
