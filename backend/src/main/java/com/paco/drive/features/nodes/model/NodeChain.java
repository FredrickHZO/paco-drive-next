package com.paco.drive.features.nodes.model;

import com.paco.drive.features.nodes.entity.NodeEntity;
import java.util.List;
import lombok.Data;

/**
 * A node the caller may see, with its ancestors from the root folder down to its parent (empty for a root folder).
 */
@Data
public class NodeChain {

    private NodeEntity node;
    private List<ChainLink> ancestors;
}
