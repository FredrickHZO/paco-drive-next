package com.paco.drive.features.nodes.service;

import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.id.PrefixEnum;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.naming.NodeNames;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.mapper.NodesMapper;
import com.paco.drive.features.nodes.repository.NodeRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import lombok.RequiredArgsConstructor;

/**
 * New folders. The caller holds the space lock, so the free name chosen here cannot be taken before the commit.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class NodesCreationService {

    private final NodeRepository nodeRepository;
    private final NodesMapper nodesMapper;
    private final IdGenerator idGenerator;

    /** A subfolder named requestedName, or the next free name; the parent's modifiedAt becomes now. */
    public NodeEntity createFolder(NodeEntity parent, String requestedName, Instant now) {
        List<String> siblingKeys = nodeRepository.findLiveChildKeys(parent.getId());
        Set<String> takenKeys = new HashSet<>(siblingKeys);
        String name = NodeNames.freeFolderName(requestedName, takenKeys);
        String id = idGenerator.newId(PrefixEnum.NODE);
        String etag = idGenerator.newId(PrefixEnum.ETAG);

        NodeEntity folder = nodesMapper.toFolder(id, parent.getSpace(), parent, name, etag, now);
        nodeRepository.persist(folder);

        // A child was added: the parent's modifiedAt changes, its etag does not (contract).
        parent.setModifiedAt(now);
        nodeRepository.persist(parent);
        return folder;
    }
}
