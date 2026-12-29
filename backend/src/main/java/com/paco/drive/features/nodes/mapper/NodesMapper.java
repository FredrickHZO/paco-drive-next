package com.paco.drive.features.nodes.mapper;

import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.pagination.Page;
import com.paco.drive.common.naming.NodeNames;
import com.paco.drive.features.nodes.dto.response.DtoNodeChangeResponse;
import com.paco.drive.features.nodes.dto.response.DtoNodeDetailResponse;
import com.paco.drive.features.nodes.dto.response.DtoNodeResponse;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.enums.NodeTypeEnum;
import com.paco.drive.features.nodes.model.ChainLink;
import com.paco.drive.features.nodes.model.FolderCounts;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.nodes.model.ListingPosition;
import com.paco.drive.features.nodes.model.NodeChain;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.Tuple;
import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Builds the objects of the nodes feature.
 */
@ApplicationScoped
public class NodesMapper {

    /** A new folder; parent is null for a space's root folder. */
    public NodeEntity toFolder(String id, SpaceEntity space, NodeEntity parent, String name, String etag, Instant now) {
        String nameKey = NodeNames.collisionKey(name);
        NodeEntity folder = new NodeEntity();
        folder.setId(id);
        folder.setSpace(space);
        folder.setParent(parent);
        folder.setType(NodeTypeEnum.FOLDER);
        folder.setName(name);
        folder.setNameKey(nameKey);
        folder.setEtag(etag);
        folder.setCreatedAt(now);
        folder.setModifiedAt(now);
        return folder;
    }

    /** requestedName only when the folder got another name. */
    public DtoNodeChangeResponse toNodeChangeResponse(NodeEntity node, Map<String, FolderCounts> counts, String requestedName) {
        DtoNodeResponse nodeResponse = toNodeResponse(node, counts);
        DtoNodeChangeResponse response = new DtoNodeChangeResponse();
        response.setNode(nodeResponse);
        if (!node.getName().equals(requestedName)) {
            response.setRequestedName(requestedName);
        }

        return response;
    }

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

    public DtoNodeResponse toNodeResponse(NodeEntity node, Map<String, FolderCounts> counts) {
        DtoNodeResponse response = new DtoNodeResponse();
        fillNodeFields(response, node, counts);
        return response;
    }

    /** sizeBytes is null for a file. */
    public DtoNodeDetailResponse toNodeDetailResponse(NodeChain chain, Map<String, FolderCounts> counts, Long sizeBytes) {
        List<DtoNodeDetailResponse.Ancestor> ancestors = new ArrayList<>();
        for (ChainLink link : chain.getAncestors()) {
            DtoNodeDetailResponse.Ancestor ancestor = new DtoNodeDetailResponse.Ancestor();
            ancestor.setId(link.getId());
            ancestor.setName(link.getName());
            ancestors.add(ancestor);
        }

        DtoNodeDetailResponse response = new DtoNodeDetailResponse();
        fillNodeFields(response, chain.getNode(), counts);
        response.setSizeBytes(sizeBytes);
        response.setAncestors(ancestors);
        return response;
    }

    // The fields every node response shares, written once.
    // Folders also carry their counts; a folder without a row in counts holds nothing.
    private static void fillNodeFields(DtoNodeResponse response, NodeEntity node, Map<String, FolderCounts> counts) {
        NodeEntity parent = node.getParent();

        response.setId(node.getId());
        response.setType(node.getType());
        response.setName(node.getName());
        response.setParentId(parent == null ? null : parent.getId());
        response.setSpaceId(node.getSpace().getId());
        response.setEtag(node.getEtag());
        response.setCreatedAt(node.getCreatedAt());
        response.setModifiedAt(node.getModifiedAt());
        if (node.getType() == NodeTypeEnum.FOLDER) {
            FolderCounts folderCounts = counts.get(node.getId());
            response.setFolderCount(folderCounts.getFolderCount());
            response.setFileCount(folderCounts.getFileCount());
        }
    }

    /** The counts of each folder, from NodeRepository.countLiveChildren read by column name; 0 and 0 without a row. */
    public Map<String, FolderCounts> toFolderCounts(List<String> folderIds, List<Tuple> rows) {
        Map<String, FolderCounts> counts = new HashMap<>();
        for (String folderId : folderIds) {
            FolderCounts empty = new FolderCounts();
            empty.setFolderCount(0);
            empty.setFileCount(0);
            counts.put(folderId, empty);
        }

        for (Tuple row : rows) {
            FolderCounts folderCounts = counts.get(row.get("PARENT_ID", String.class));
            folderCounts.setFolderCount(row.get("FOLDER_COUNT", Number.class).intValue());
            folderCounts.setFileCount(row.get("FILE_COUNT", Number.class).intValue());
        }

        return counts;
    }

    public DtoPageResponse<DtoNodeResponse> toNodePageResponse(Page<NodeEntity> page, Map<String, FolderCounts> counts, String nextCursor) {
        List<DtoNodeResponse> items = new ArrayList<>();
        for (NodeEntity node : page.getItems()) {
            DtoNodeResponse item = toNodeResponse(node, counts);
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
