package com.paco.drive.features.nodes.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.security.VerifiedSession;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.enums.NodeTypeEnum;
import com.paco.drive.features.nodes.error.DestinationNotAFolderPacoException;
import com.paco.drive.features.nodes.error.InvalidMovePacoException;
import com.paco.drive.features.nodes.error.NodeNotFoundPacoException;
import com.paco.drive.features.nodes.error.NotAFolderPacoException;
import com.paco.drive.features.nodes.error.RootImmutablePacoException;
import com.paco.drive.features.nodes.error.NestingLimitExceededPacoException;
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

    /** The deepest level a node may have (contract); a root folder is level 0. */
    private static final int MAX_DEPTH = 64;

    private final NodeRepository nodeRepository;
    private final SpacesAccessService spacesAccessService;
    private final NodesMapper nodesMapper;

    public NodeChain requireVisible(String nodeId, VerifiedSession caller) {
        NodeEntity node = nodeRepository.findById(nodeId);
        if (node == null) {
            throw new NodeNotFoundPacoException(nodeId);
        }

        // A node in another space answers like a missing one.
        if (!spacesAccessService.isOwnSpace(node.getSpace(), caller)) {
            throw new NodeNotFoundPacoException(nodeId);
        }

        List<Tuple> rows = nodeRepository.findChain(nodeId);
        List<ChainLink> chain = nodesMapper.toChainLinks(rows);
        for (ChainLink link : chain) {
            if (link.isTrashed()) {
                throw new NodeNotFoundPacoException(nodeId);
            }
        }

        // The chain starts at the node; breadcrumbs go from the root folder down to the parent.
        List<ChainLink> ancestors = new ArrayList<>(chain.subList(1, chain.size()));
        Collections.reverse(ancestors);
        NodeChain visible = nodesMapper.toNodeChain(node, ancestors);
        return visible;
    }

    /** A visible node that must be a folder: a file is NOT_A_FOLDER. */
    public NodeEntity requireVisibleFolder(String nodeId, VerifiedSession caller) {
        NodeChain chain = requireVisible(nodeId, caller);
        NodeEntity folder = chain.getNode();
        if (folder.getType() != NodeTypeEnum.FOLDER) {
            throw new NotAFolderPacoException(nodeId);
        }

        return folder;
    }

    /** A visible folder to create or move something into: a file is NOT_A_FOLDER with details.destinationId. */
    public NodeChain requireDestinationFolder(String destinationId, VerifiedSession caller) {
        NodeChain chain = requireVisible(destinationId, caller);
        NodeEntity destination = chain.getNode();
        if (destination.getType() != NodeTypeEnum.FOLDER) {
            throw new DestinationNotAFolderPacoException(destinationId);
        }

        return chain;
    }

    /** A new node in this folder stays within the deepest level allowed: creating a folder, starting an upload. */
    public void requireRoomForChild(NodeChain folderChain) {
        requireDepthFits(folderChain, 0);
    }

    /**
     * Where the node may move: a destination folder that is neither the node itself nor one of its descendants, with
     * room for the node and everything under it.
     */
    public NodeEntity requireMoveDestination(String destinationId, NodeEntity node, VerifiedSession caller) {
        NodeChain chain = requireDestinationFolder(destinationId, caller);
        NodeEntity destination = chain.getNode();
        if (destination.getId().equals(node.getId())) {
            throw new InvalidMovePacoException(destinationId);
        }

        // The node is above the destination: the destination is one of its descendants.
        for (ChainLink ancestor : chain.getAncestors()) {
            if (ancestor.getId().equals(node.getId())) {
                throw new InvalidMovePacoException(destinationId);
            }
        }

        int subtreeHeight = nodeRepository.findSubtreeHeight(node.getId(), MAX_DEPTH);
        requireDepthFits(chain, subtreeHeight);
        return destination;
    }

    // A root folder is level 0; a child of the folder is one level below it, and levelsBelow more under that child.
    private void requireDepthFits(NodeChain folderChain, int levelsBelow) {
        int folderDepth = folderChain.getAncestors().size();
        int deepest = folderDepth + 1 + levelsBelow;
        if (deepest > MAX_DEPTH) {
            throw new NestingLimitExceededPacoException(MAX_DEPTH);
        }
    }

    /** A root folder is changed only through its owner's displayName. */
    public void requireNotRoot(NodeEntity node) {
        if (node.getParent() == null) {
            throw new RootImmutablePacoException(node.getId());
        }
    }
}
