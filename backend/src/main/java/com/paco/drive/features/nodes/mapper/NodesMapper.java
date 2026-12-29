package com.paco.drive.features.nodes.mapper;

import com.paco.drive.features.nodes.dto.response.DtoNodeDetailResponse;
import com.paco.drive.features.nodes.dto.response.DtoNodeResponse;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.model.ChainLink;
import com.paco.drive.features.nodes.model.NodeChain;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.Tuple;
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
}
