package com.paco.drive.features.nodes.facade;

import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.naming.NodeNames;
import com.paco.drive.common.pagination.Page;
import com.paco.drive.common.pagination.PageLimit;
import com.paco.drive.common.pagination.SortOrderEnum;
import com.paco.drive.common.security.CurrentSession;
import com.paco.drive.common.security.VerifiedSession;
import com.paco.drive.features.nodes.dto.request.DtoCreateFolderRequest;
import com.paco.drive.features.nodes.dto.request.DtoUpdateNodeRequest;
import com.paco.drive.features.nodes.dto.response.DtoNodeChangeResponse;
import com.paco.drive.features.nodes.dto.response.DtoNodeDetailResponse;
import com.paco.drive.features.nodes.dto.response.DtoNodeResponse;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.enums.NodeSortEnum;
import com.paco.drive.features.nodes.mapper.NodesMapper;
import com.paco.drive.features.nodes.enums.NodeTypeEnum;
import com.paco.drive.features.nodes.model.FolderCounts;
import com.paco.drive.features.nodes.model.NodeChain;
import com.paco.drive.features.nodes.service.NodesAccessService;
import com.paco.drive.features.nodes.service.NodesContentsService;
import com.paco.drive.features.nodes.service.NodesCreationService;
import com.paco.drive.features.nodes.service.NodesUpdateService;
import com.paco.drive.features.nodes.service.NodesListingService;
import jakarta.enterprise.context.ApplicationScoped;
import com.paco.drive.features.spaces.service.SpacesAccessService;
import jakarta.transaction.Transactional;
import java.time.Clock;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class NodesFacade {

    private final CurrentSession currentSession;
    private final NodesAccessService nodesAccessService;
    private final NodesListingService nodesListingService;
    private final NodesCreationService nodesCreationService;
    private final NodesUpdateService nodesUpdateService;
    private final NodesContentsService nodesContentsService;
    private final SpacesAccessService spacesAccessService;
    private final NodesMapper nodesMapper;
    private final Clock clock;

    @Transactional
    public DtoNodeDetailResponse getNode(String nodeId) {
        VerifiedSession caller = currentSession.getVerifiedSession();
        NodeChain chain = nodesAccessService.requireVisible(nodeId, caller);

        NodeEntity node = chain.getNode();
        Map<String, FolderCounts> counts = nodesContentsService.countsOf(List.of(node));
        Long sizeBytes = null;
        if (node.getType() == NodeTypeEnum.FOLDER) {
            sizeBytes = nodesContentsService.sizeOf(node);
        }

        DtoNodeDetailResponse response = nodesMapper.toNodeDetailResponse(chain, counts, sizeBytes);
        return response;
    }

    @Transactional
    public DtoPageResponse<DtoNodeResponse> listChildren(String nodeId, String sort, String order, String cursor, Integer limit) {
        Instant now = clock.instant();
        NodeSortEnum nodeSort = NodeSortEnum.fromQuery(sort);
        SortOrderEnum sortOrder = SortOrderEnum.fromQuery(order);
        int pageLimit = PageLimit.require(limit);

        VerifiedSession caller = currentSession.getVerifiedSession();
        NodeEntity folder = nodesAccessService.requireVisibleFolder(nodeId, caller);
        Page<NodeEntity> page = nodesListingService.listChildren(folder, nodeSort, sortOrder, cursor, pageLimit, now);
        String nextCursor = nodesListingService.nextCursor(page, folder, nodeSort, sortOrder, now);

        Map<String, FolderCounts> counts = nodesContentsService.countsOf(page.getItems());
        DtoPageResponse<DtoNodeResponse> response = nodesMapper.toNodePageResponse(page, counts, nextCursor);
        return response;
    }

    /** Under the caller's space lock, the parent is checked again and the name chosen. */
    @Transactional
    public DtoNodeChangeResponse createFolder(String parentId, DtoCreateFolderRequest request) {
        Instant now = clock.instant();
        String requestedName = NodeNames.normalize(request.getName());

        VerifiedSession caller = currentSession.getVerifiedSession();
        spacesAccessService.lockOwnSpace(caller);
        NodeChain parentChain = nodesAccessService.requireDestinationFolder(parentId, caller);
        nodesAccessService.requireRoomForChild(parentChain);
        NodeEntity parent = parentChain.getNode();
        NodeEntity folder = nodesCreationService.createFolder(parent, requestedName, now);

        Map<String, FolderCounts> counts = nodesContentsService.countsOf(List.of(folder));
        DtoNodeChangeResponse response = nodesMapper.toNodeChangeResponse(folder, counts, requestedName);
        return response;
    }

    /** Checks in the contract's order, under the caller's space lock: node, root, destination, folder, cycle. */
    @Transactional
    public DtoNodeChangeResponse updateNode(String nodeId, DtoUpdateNodeRequest request) {
        Instant now = clock.instant();
        VerifiedSession caller = currentSession.getVerifiedSession();
        spacesAccessService.lockOwnSpace(caller);

        NodeChain chain = nodesAccessService.requireVisible(nodeId, caller);
        NodeEntity node = chain.getNode();
        nodesAccessService.requireNotRoot(node);

        NodeEntity destination = node.getParent();
        if (request.getParentId() != null) {
            destination = nodesAccessService.requireMoveDestination(request.getParentId(), node, caller);
        }

        // A move without a name keeps the node's name; it is also the requestedName if that name is taken.
        String requestedName = node.getName();
        if (request.getName() != null) {
            requestedName = NodeNames.normalize(request.getName());
        }

        NodeEntity updated = nodesUpdateService.renameOrMove(node, destination, requestedName, now);
        Map<String, FolderCounts> counts = nodesContentsService.countsOf(List.of(updated));
        DtoNodeChangeResponse response = nodesMapper.toNodeChangeResponse(updated, counts, requestedName);
        return response;
    }
}
