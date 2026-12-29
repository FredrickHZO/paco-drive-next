package com.paco.drive.features.nodes.service;

import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.security.VerifiedSession;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.mapper.NodesMapper;
import com.paco.drive.features.nodes.model.ChainLink;
import com.paco.drive.features.nodes.model.NodeChain;
import com.paco.drive.features.nodes.repository.NodeRepository;
import com.paco.drive.features.spaces.service.SpacesAccessService;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.Tuple;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import lombok.RequiredArgsConstructor;

/**
 * Which nodes the caller may address by ID: one in a space they can reach (SpacesAccessService decides) that is not in
 * the trash, itself or through any folder above it. Anything else is NOT_FOUND alike, so nobody learns what exists.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class NodesAccessService {

    private final NodeRepository nodeRepository;
    private final SpacesAccessService spacesAccessService;
    private final NodesMapper nodesMapper;

    public NodeChain requireVisible(String nodeId, VerifiedSession caller) {
        NodeEntity node = nodeRepository.findById(nodeId);
        if (node == null) {
            throw new PacoException(ErrorCode.NOT_FOUND);
        }

        String spaceId = node.getSpace().getId();
        spacesAccessService.requireAccessible(spaceId, caller);

        List<Tuple> rows = nodeRepository.findChain(nodeId);
        List<ChainLink> chain = nodesMapper.toChainLinks(rows);
        for (ChainLink link : chain) {
            if (link.isTrashed()) {
                throw new PacoException(ErrorCode.NOT_FOUND);
            }
        }

        // The chain starts at the node; breadcrumbs go from the root folder down to the parent.
        List<ChainLink> ancestors = new ArrayList<>(chain.subList(1, chain.size()));
        Collections.reverse(ancestors);
        NodeChain visible = nodesMapper.toNodeChain(node, ancestors);
        return visible;
    }
}
