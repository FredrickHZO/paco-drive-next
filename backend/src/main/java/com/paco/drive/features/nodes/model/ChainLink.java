package com.paco.drive.features.nodes.model;

import lombok.Data;

/**
 * One node of the chain from a node up to its root folder: enough for breadcrumbs and for "is it in the trash".
 */
@Data
public class ChainLink {

    private String id;
    private String name;
    private boolean trashed;
}
