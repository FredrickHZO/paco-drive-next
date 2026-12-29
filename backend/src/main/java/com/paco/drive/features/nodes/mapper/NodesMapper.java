package com.paco.drive.features.nodes.mapper;

import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.pagination.Page;
import com.paco.drive.features.nodes.dto.response.DtoNodeDetailResponse;
import com.paco.drive.features.nodes.dto.response.DtoNodeResponse;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.model.ChainLink;
import com.paco.drive.features.nodes.model.ListingPosition;
import com.paco.drive.features.nodes.model.NodeChain;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.Tuple;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

/**
 * Builds the objects of the nodes feature.
 */
@ApplicationScoped
public class NodesMapper {

    public NodeChain toNodeChain(NodeEntity node, List<ChainLink> ancestors) {
        NodeChain chain = new NodeChain();
        chain.setNode(node);
        chain.setAncestors(ancestors);
        return chain;
    }

    /** The rows of NodeRepository.findChain, read by column name. */
    public List<ChainLink> toChainLinks(List<Tuple> rows) {
        List<ChainLink> links = new ArrayList<>();
        for (Tuple row : rows) {
            ChainLink link = new ChainLink();
            link.setId(row.get("ID", String.class));
            link.setName(row.get("NAME", String.class));
            link.setTrashed(row.get("TRASHED", Boolean.class));
            links.add(link);
        }

        return links;
    }

    public DtoNodeResponse toNodeResponse(NodeEntity node) {
        DtoNodeResponse response = new DtoNodeResponse();
        fillNodeFields(response, node);
        return response;
    }

    public DtoNodeDetailResponse toNodeDetailResponse(NodeChain chain) {
        List<DtoNodeDetailResponse.Ancestor> ancestors = new ArrayList<>();
        for (ChainLink link : chain.getAncestors()) {
            DtoNodeDetailResponse.Ancestor ancestor = new DtoNodeDetailResponse.Ancestor();
            ancestor.setId(link.getId());
            ancestor.setName(link.getName());
            ancestors.add(ancestor);
        }

        DtoNodeDetailResponse response = new DtoNodeDetailResponse();
        fillNodeFields(response, chain.getNode());
        response.setAncestors(ancestors);
        return response;
    }

    // The fields every node response shares, written once.
    private static void fillNodeFields(DtoNodeResponse response, NodeEntity node) {
        NodeEntity parent = node.getParent();

        response.setId(node.getId());
        response.setType(node.getType());
        response.setName(node.getName());
        response.setParentId(parent == null ? null : parent.getId());
        response.setSpaceId(node.getSpace().getId());
        response.setEtag(node.getEtag());
        response.setCreatedAt(node.getCreatedAt());
        response.setModifiedAt(node.getModifiedAt());
    }

    public DtoPageResponse<DtoNodeResponse> toNodePageResponse(Page<NodeEntity> page, String nextCursor) {
        List<DtoNodeResponse> items = new ArrayList<>();
        for (NodeEntity node : page.getItems()) {
            DtoNodeResponse item = toNodeResponse(node);
            items.add(item);
        }

        DtoPageResponse<DtoNodeResponse> response = new DtoPageResponse<>();
        response.setItems(items);
        response.setNextCursor(nextCursor);
        return response;
    }

    /**
     * The beginning of a group. The query skips the "after" condition, but every parameter is still bound and needs a
     * typed value: these placeholders are never compared.
     */
    public ListingPosition toFirstPosition() {
        ListingPosition position = new ListingPosition();
        position.setFirst(true);
        position.setId("");
        position.setName("");
        position.setSizeBytes(0L);
        position.setModifiedAt(Instant.EPOCH);
        position.setMimeType("");
        return position;
    }

    public ListingPosition toFolderPosition(String id, String name) {
        ListingPosition position = new ListingPosition();
        position.setFirst(false);
        position.setId(id);
        position.setName(name);
        return position;
    }

    public ListingPosition toFilePosition(String id, String name, long sizeBytes, Instant modifiedAt, String mimeType) {
        ListingPosition position = new ListingPosition();
        position.setFirst(false);
        position.setId(id);
        position.setName(name);
        position.setSizeBytes(sizeBytes);
        position.setModifiedAt(modifiedAt);
        position.setMimeType(mimeType);
        return position;
    }
}
