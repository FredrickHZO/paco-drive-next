package com.paco.drive.features.nodes.service;

import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.id.PrefixEnum;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.naming.NodeAutoRename;
import com.paco.drive.common.naming.NodeNames;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.enums.NodeTypeEnum;
import com.paco.drive.features.nodes.repository.NodeRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import java.util.Set;
import lombok.RequiredArgsConstructor;

/**
 * Renames and moves. The caller holds the space lock, so the free name chosen here stays free until the commit and
 * two moves can never build a cycle together.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class NodesUpdateService {

    private final NodeRepository nodeRepository;
    private final IdGenerator idGenerator;

    /**
     * The node named requestedName (or the next free name) inside destination. When nothing changes, nothing is
     * written. Otherwise the node gets a new etag and keeps its modifiedAt, while the parents it left and entered get
     * modifiedAt now (contract).
     */
    public NodeEntity renameOrMove(NodeEntity node, NodeEntity destination, String requestedName, Instant now) {
        NodeEntity oldParent = node.getParent();
        boolean moved = !destination.getId().equals(oldParent.getId());

        Set<String> takenKeys = takenKeysFor(node, destination);
        boolean folder = node.getType() == NodeTypeEnum.FOLDER;
        String name = NodeAutoRename.freeName(requestedName, folder, takenKeys);
        if (!moved && name.equals(node.getName())) {
            return node;
        }

        String nameKey = NodeNames.collisionKey(name);
        String etag = idGenerator.newId(PrefixEnum.ETAG);
        node.setName(name);
        node.setNameKey(nameKey);
        node.setParent(destination);
        node.setEtag(etag);
        nodeRepository.persist(node);

        oldParent.setModifiedAt(now);
        nodeRepository.persist(oldParent);
        if (moved) {
            destination.setModifiedAt(now);
            nodeRepository.persist(destination);
        }

        return node;
    }

    // The names taken in the destination; in its own folder a node never collides with itself (its key is unique there).
    private Set<String> takenKeysFor(NodeEntity node, NodeEntity destination) {
        Set<String> takenKeys = nodeRepository.findLiveChildKeys(destination.getId());
        if (destination.getId().equals(node.getParent().getId())) {
            takenKeys.remove(node.getNameKey());
        }

        return takenKeys;
    }
}
