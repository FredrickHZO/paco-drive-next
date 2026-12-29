package com.paco.drive.features.nodes.repository;

import com.paco.drive.common.pagination.SortOrderEnum;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.model.ListingPosition;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.Query;
import jakarta.persistence.Tuple;
import java.time.Instant;
import java.util.Collection;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.Map;

@ApplicationScoped
public class NodeRepository implements PanacheRepositoryBase<NodeEntity, String> {

    private static final int SPACE_ID_COLUMN = 0;
    private static final int SUM_COLUMN = 1;

    // From the node up to its root folder. The depth cap only guards against a cycle in broken data (moves refuse them).
    private static final String FIND_CHAIN = """
        WITH RECURSIVE CHAIN (ID, PARENT_ID, NAME, TRASHED, DEPTH) AS (
            SELECT ID, PARENT_ID, NAME, TRASHED_AT IS NOT NULL, 0 FROM NODES WHERE ID = :nodeId
            UNION ALL
            SELECT PARENT.ID, PARENT.PARENT_ID, PARENT.NAME, PARENT.TRASHED_AT IS NOT NULL, CHAIN.DEPTH + 1
            FROM NODES PARENT JOIN CHAIN ON PARENT.ID = CHAIN.PARENT_ID
            WHERE CHAIN.DEPTH < :maxDepth
        )
        SELECT ID, NAME, TRASHED FROM CHAIN ORDER BY DEPTH
        """;
    private static final int MAX_DEPTH = 1000;

    // Overdue trash items carry purge_at; their descendants do not, so the tree is walked down from them.
    private static final String SUM_USED_BYTES_BY_SPACE = """
        WITH RECURSIVE OVERDUE (ID) AS (
            SELECT ID FROM NODES WHERE SPACE_ID IN (:spaceIds) AND PURGE_AT <= :now
            UNION ALL
            SELECT CHILD.ID FROM NODES CHILD JOIN OVERDUE ON CHILD.PARENT_ID = OVERDUE.ID
        )
        SELECT SPACE_ID, SUM(SIZE_BYTES)
        FROM NODES
        WHERE SPACE_ID IN (:spaceIds)
            AND TYPE = 'FILE'
            AND ID NOT IN (SELECT ID FROM OVERDUE)
        GROUP BY SPACE_ID
        """;

    /**
     * Bytes of each space's files, trash included, overdue trash items and everything inside them excluded, in one
     * query for all the spaces; a space without files is 0.
     */
    public Map<String, Long> sumUsedBytesBySpace(Collection<String> spaceIds, Instant now) {
        Map<String, Long> usedBytes = new HashMap<>();
        for (String spaceId : spaceIds) {
            usedBytes.put(spaceId, 0L);
        }

        @SuppressWarnings("unchecked")
        List<Object[]> rows = getEntityManager()
            .createNativeQuery(SUM_USED_BYTES_BY_SPACE)
            .setParameter("spaceIds", spaceIds)
            .setParameter("now", now)
            .getResultList();
        for (Object[] row : rows) {
            String spaceId = (String) row[SPACE_ID_COLUMN];
            Number sum = (Number) row[SUM_COLUMN];
            usedBytes.put(spaceId, sum.longValue());
        }

        return usedBytes;
    }

    /**
     * The node itself first, then each parent up to the root folder; empty when the node does not exist. Columns, by
     * name: ID, NAME, TRASHED.
     */
    public List<Tuple> findChain(String nodeId) {
        @SuppressWarnings("unchecked")
        List<Tuple> rows = getEntityManager()
            .createNativeQuery(FIND_CHAIN, Tuple.class)
            .setParameter("nodeId", nodeId)
            .setParameter("maxDepth", MAX_DEPTH)
            .getResultList();
        return rows;
    }

    /** The collision keys of the folder's children that are not in the trash. */
    public Set<String> findLiveChildKeys(String parentId) {
        List<String> keys = getEntityManager()
            .createQuery("select n.nameKey from NodeEntity n where n.parent.id = :parentId and n.trashedAt is null", String.class)
            .setParameter("parentId", parentId)
            .getResultList();
        Set<String> keySet = new HashSet<>(keys);
        return keySet;
    }

    // The listing queries, one per order of a folder's contents. {direction} is ASC or DESC and {after} is > or <, both
    // from SortOrderEnum, never from the request. On a first page :first is true and switches the "after" condition off.

    private static final String FOLDERS_BY_NAME = """
        SELECT * FROM NODES
        WHERE PARENT_ID = :parentId AND TRASHED_AT IS NULL AND TYPE = 'FOLDER'
            AND (:first OR (NAME COLLATE PACO_NATURAL, ID) {after} (:afterName COLLATE PACO_NATURAL, :afterId))
        ORDER BY NAME COLLATE PACO_NATURAL {direction}, ID {direction}
        LIMIT :size
        """;

    private static final String FILES_BY_NAME = """
        SELECT * FROM NODES
        WHERE PARENT_ID = :parentId AND TRASHED_AT IS NULL AND TYPE = 'FILE'
            AND (:first OR (NAME COLLATE PACO_NATURAL, ID) {after} (:afterName COLLATE PACO_NATURAL, :afterId))
        ORDER BY NAME COLLATE PACO_NATURAL {direction}, ID {direction}
        LIMIT :size
        """;

    private static final String FILES_BY_SIZE = """
        SELECT * FROM NODES
        WHERE PARENT_ID = :parentId AND TRASHED_AT IS NULL AND TYPE = 'FILE'
            AND (:first OR (SIZE_BYTES, ID) {after} (:afterSize, :afterId))
        ORDER BY SIZE_BYTES {direction}, ID {direction}
        LIMIT :size
        """;

    private static final String FILES_BY_MODIFIED_AT = """
        SELECT * FROM NODES
        WHERE PARENT_ID = :parentId AND TRASHED_AT IS NULL AND TYPE = 'FILE'
            AND (:first OR (MODIFIED_AT, ID) {after} (:afterModifiedAt, :afterId))
        ORDER BY MODIFIED_AT {direction}, ID {direction}
        LIMIT :size
        """;

    private static final String FILES_BY_TYPE = """
        SELECT * FROM NODES
        WHERE PARENT_ID = :parentId AND TRASHED_AT IS NULL AND TYPE = 'FILE'
            AND (:first OR (MIME_TYPE, NAME COLLATE PACO_NATURAL, ID) {after} (:afterMimeType, :afterName COLLATE PACO_NATURAL, :afterId))
        ORDER BY MIME_TYPE {direction}, NAME COLLATE PACO_NATURAL {direction}, ID {direction}
        LIMIT :size
        """;

    /** Live subfolders in natural name order, then node ID. */
    public List<NodeEntity> findFoldersByName(String parentId, SortOrderEnum order, ListingPosition after, int size) {
        Query query = listingQuery(FOLDERS_BY_NAME, parentId, order, after, size);
        query.setParameter("afterName", after.getName());
        return resultsOf(query);
    }

    /** Live files in natural name order, then node ID. */
    public List<NodeEntity> findFilesByName(String parentId, SortOrderEnum order, ListingPosition after, int size) {
        Query query = listingQuery(FILES_BY_NAME, parentId, order, after, size);
        query.setParameter("afterName", after.getName());
        return resultsOf(query);
    }

    /** Live files by size, then node ID. */
    public List<NodeEntity> findFilesBySize(String parentId, SortOrderEnum order, ListingPosition after, int size) {
        Query query = listingQuery(FILES_BY_SIZE, parentId, order, after, size);
        query.setParameter("afterSize", after.getSizeBytes());
        return resultsOf(query);
    }

    /** Live files by modification time, then node ID. */
    public List<NodeEntity> findFilesByModifiedAt(String parentId, SortOrderEnum order, ListingPosition after, int size) {
        Query query = listingQuery(FILES_BY_MODIFIED_AT, parentId, order, after, size);
        query.setParameter("afterModifiedAt", after.getModifiedAt());
        return resultsOf(query);
    }

    /** Live files by MIME type, then natural name order, then node ID. */
    public List<NodeEntity> findFilesByType(String parentId, SortOrderEnum order, ListingPosition after, int size) {
        Query query = listingQuery(FILES_BY_TYPE, parentId, order, after, size);
        query.setParameter("afterMimeType", after.getMimeType());
        query.setParameter("afterName", after.getName());
        return resultsOf(query);
    }

    // The query with its direction filled in, and the parameters every listing has.
    private Query listingQuery(String template, String parentId, SortOrderEnum order, ListingPosition after, int size) {
        String sql = template
            .replace("{direction}", order.getSqlDirection())
            .replace("{after}", order.getSqlAfter());

        Query query = getEntityManager().createNativeQuery(sql, NodeEntity.class);
        query.setParameter("parentId", parentId);
        query.setParameter("first", after.isFirst());
        query.setParameter("afterId", after.getId());
        query.setParameter("size", size);
        return query;
    }

    @SuppressWarnings("unchecked")
    private static List<NodeEntity> resultsOf(Query query) {
        List<NodeEntity> nodes = query.getResultList();
        return nodes;
    }
}
