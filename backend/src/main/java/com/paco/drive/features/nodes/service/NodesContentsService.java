package com.paco.drive.features.nodes.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.enums.NodeTypeEnum;
import com.paco.drive.features.nodes.mapper.NodesMapper;
import com.paco.drive.features.nodes.model.FolderCounts;
import com.paco.drive.features.nodes.repository.NodeRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.Tuple;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;

/**
 * What folders hold: the counts every folder response carries, and the total size the open folder shows.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class NodesContentsService {

    private final NodeRepository nodeRepository;
    private final NodesMapper nodesMapper;

    /** The counts of every folder among the nodes, by folder ID, in one query; files have none. */
    public Map<String, FolderCounts> countsOf(Collection<NodeEntity> nodes) {
        List<String> folderIds = new ArrayList<>();
        for (NodeEntity node : nodes) {
            if (node.getType() == NodeTypeEnum.FOLDER) {
                folderIds.add(node.getId());
            }
        }

        if (folderIds.isEmpty()) {
            return Map.of();
        }

        List<Tuple> rows = nodeRepository.countLiveChildren(folderIds);
        Map<String, FolderCounts> counts = nodesMapper.toFolderCounts(folderIds, rows);
        return counts;
    }

    public long sizeOf(NodeEntity folder) {
        long sizeBytes = nodeRepository.sumLiveFileBytesUnder(folder.getId());
        return sizeBytes;
    }
}
