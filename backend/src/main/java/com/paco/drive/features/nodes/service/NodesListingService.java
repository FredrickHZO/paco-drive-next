package com.paco.drive.features.nodes.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.pagination.Page;
import com.paco.drive.common.pagination.PageCursorCodec;
import com.paco.drive.common.pagination.PageLimit;
import com.paco.drive.common.pagination.PageMapper;
import com.paco.drive.common.pagination.SortOrderEnum;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.enums.NodeSortEnum;
import com.paco.drive.features.nodes.enums.NodeTypeEnum;
import com.paco.drive.features.nodes.mapper.NodesMapper;
import com.paco.drive.features.nodes.model.ListingPosition;
import com.paco.drive.features.nodes.repository.NodeRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import lombok.RequiredArgsConstructor;

/**
 * A folder's contents, a page at a time (contract): folders first, in natural name order, then files by the sort;
 * the order applies within each group; ties by node ID. A page takes the folders after the cursor and, when they run
 * out, fills up with the first files. The cursor holds the last node of the page: its type and its sort values.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class NodesListingService {

    private static final String CHILDREN_LIST = "nodes.children";
    private static final String TYPE = "type";
    private static final String ID = "id";
    private static final String NAME = "name";
    private static final String SIZE_BYTES = "sizeBytes";
    private static final String MODIFIED_AT = "modifiedAt";
    private static final String MIME_TYPE = "mimeType";

    private final NodeRepository nodeRepository;
    private final PageCursorCodec pageCursorCodec;
    private final PageMapper pageMapper;
    private final NodesMapper nodesMapper;

    public Page<NodeEntity> listChildren(NodeEntity folder, NodeSortEnum sort, SortOrderEnum order, String cursor, int limit, Instant now) {
        Map<String, String> filters = filtersOf(folder, sort, order);
        Optional<Map<String, String>> last = pageCursorCodec.decode(cursor, CHILDREN_LIST, filters, now);
        boolean pastTheFolders = last.isPresent() && isFile(last.get());

        int size = PageLimit.fetchSize(limit);
        List<NodeEntity> fetched = new ArrayList<>();
        if (!pastTheFolders) {
            ListingPosition afterFolder = nodesMapper.toFirstPosition();
            if (last.isPresent()) {
                afterFolder = folderPositionOf(last.get());
            }

            List<NodeEntity> folders = nodeRepository.findFoldersByName(folder.getId(), order, afterFolder, size);
            fetched.addAll(folders);
        }

        if (fetched.size() < size) {
            ListingPosition afterFile = nodesMapper.toFirstPosition();
            if (pastTheFolders) {
                afterFile = filePositionOf(last.get());
            }

            List<NodeEntity> files = findFiles(folder.getId(), sort, order, afterFile, size - fetched.size());
            fetched.addAll(files);
        }

        Page<NodeEntity> page = pageMapper.toPage(fetched, limit);
        return page;
    }

    /** The cursor of the page after this one, or null when it is the last. */
    public String nextCursor(Page<NodeEntity> page, NodeEntity folder, NodeSortEnum sort, SortOrderEnum order, Instant now) {
        if (!page.isMore()) {
            return null;
        }

        NodeEntity last = page.getItems().getLast();
        Map<String, String> position = new HashMap<>();
        position.put(TYPE, last.getType().name());
        position.put(ID, last.getId());
        position.put(NAME, last.getName());
        if (last.getType() == NodeTypeEnum.FILE) {
            position.put(SIZE_BYTES, last.getSizeBytes().toString());
            position.put(MODIFIED_AT, last.getModifiedAt().toString());
            position.put(MIME_TYPE, last.getMimeType());
        }

        Map<String, String> filters = filtersOf(folder, sort, order);
        String cursor = pageCursorCodec.encode(CHILDREN_LIST, filters, position, now);
        return cursor;
    }

    // A cursor belongs to one folder, one sort and one order.
    private static Map<String, String> filtersOf(NodeEntity folder, NodeSortEnum sort, SortOrderEnum order) {
        return Map.of("nodeId", folder.getId(), "sort", sort.getValue(), "order", order.getValue());
    }

    private List<NodeEntity> findFiles(String folderId, NodeSortEnum sort, SortOrderEnum order, ListingPosition after, int size) {
        return switch (sort) {
            case NAME -> nodeRepository.findFilesByName(folderId, order, after, size);
            case SIZE -> nodeRepository.findFilesBySize(folderId, order, after, size);
            case MODIFIED_AT -> nodeRepository.findFilesByModifiedAt(folderId, order, after, size);
            case TYPE -> nodeRepository.findFilesByType(folderId, order, after, size);
        };
    }

    private boolean isFile(Map<String, String> position) {
        String type = pageCursorCodec.requireValue(position, TYPE);
        return type.equals(NodeTypeEnum.FILE.name());
    }

    private ListingPosition folderPositionOf(Map<String, String> position) {
        String id = pageCursorCodec.requireValue(position, ID);
        String name = pageCursorCodec.requireValue(position, NAME);
        ListingPosition folderPosition = nodesMapper.toFolderPosition(id, name);
        return folderPosition;
    }

    // A size or time that does not parse is a damaged cursor.
    private ListingPosition filePositionOf(Map<String, String> position) {
        String id = pageCursorCodec.requireValue(position, ID);
        String name = pageCursorCodec.requireValue(position, NAME);
        String sizeBytes = pageCursorCodec.requireValue(position, SIZE_BYTES);
        String modifiedAt = pageCursorCodec.requireValue(position, MODIFIED_AT);
        String mimeType = pageCursorCodec.requireValue(position, MIME_TYPE);
        try {
            ListingPosition filePosition = nodesMapper.toFilePosition(id, name, Long.parseLong(sizeBytes), Instant.parse(modifiedAt), mimeType);
            return filePosition;
        } catch (NumberFormatException | DateTimeParseException damaged) {
            throw PageCursorCodec.invalidCursor();
        }
    }
}
