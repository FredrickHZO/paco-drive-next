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
    private static final String COUNT_LIVE_CHILDREN = """
        SELECT PARENT_ID,
            COUNT(*) FILTER (WHERE TYPE = 'FOLDER') AS FOLDER_COUNT,
            COUNT(*) FILTER (WHERE TYPE = 'FILE') AS FILE_COUNT
        FROM NODES
        WHERE PARENT_ID IN (:folderIds) AND TRASHED_AT IS NULL
        GROUP BY PARENT_ID
        """;

    // Down from the folder through what is not in the trash: a trashed subfolder hides everything under it.
    private static final String SUM_LIVE_FILE_BYTES_UNDER = """
        WITH RECURSIVE LIVE (ID) AS (
            SELECT ID FROM NODES WHERE PARENT_ID = :folderId AND TRASHED_AT IS NULL
            UNION ALL
            SELECT CHILD.ID FROM NODES CHILD JOIN LIVE ON CHILD.PARENT_ID = LIVE.ID WHERE CHILD.TRASHED_AT IS NULL
        )
        SELECT COALESCE(SUM(SIZE_BYTES), 0) FROM NODES WHERE ID IN (SELECT ID FROM LIVE) AND TYPE = 'FILE'
        """;

    // Only a guard against a cycle in broken data: moves refuse cycles, and no node is deeper than the contract's 64 levels.
    private static final int CHAIN_GUARD_DEPTH = 1000;

    // How many levels the deepest node under the given one is below it (0 for a file or an empty folder), trash
    // included: a trashed descendant comes back at its place. Counting stops at :limit, all the caller needs to know.
    private static final String SUBTREE_HEIGHT = """
        WITH RECURSIVE SUBTREE (ID, DEPTH) AS (
            SELECT ID, 0 FROM NODES WHERE ID = :nodeId
            UNION ALL
            SELECT CHILD.ID, SUBTREE.DEPTH + 1
            FROM NODES CHILD JOIN SUBTREE ON CHILD.PARENT_ID = SUBTREE.ID
            WHERE SUBTREE.DEPTH < :limit
        )
        SELECT MAX(DEPTH) FROM SUBTREE
        """;

    // Overdue trash items carry purge_at; their descendants do not, so the tree is walked down from them.
    private static final String SUM_USED_BYTES_BY_SPACE = """
        WITH RECURSIVE OVERDUE (ID) AS (
            SELECT ID FROM NODES WHERE SPACE_ID IN (:spaceIds) AND PURGE_AT <= :now
            UNION ALL
            SELECT CHILD.ID FROM NODES CHILD JOIN OVERDUE ON CHILD.PARENT_ID = OVERDUE.ID
        )
        SELECT SPACE_ID, SUM(SIZE_BYTES) AS USED_BYTES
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
        List<Tuple> rows = getEntityManager()
            .createNativeQuery(SUM_USED_BYTES_BY_SPACE, Tuple.class)
            .setParameter("spaceIds", spaceIds)
            .setParameter("now", now)
            .getResultList();
        for (Tuple row : rows) {
            String spaceId = row.get("SPACE_ID", String.class);
            Number sum = row.get("USED_BYTES", Number.class);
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
            .setParameter("maxDepth", CHAIN_GUARD_DEPTH)
            .getResultList();
        return rows;
    }

    /**
     * Subfolders and files directly inside each folder, not counting the trash, in one query. Columns, by name:
     * PARENT_ID, FOLDER_COUNT, FILE_COUNT; a folder with nothing inside has no row.
     */
    public List<Tuple> countLiveChildren(Collection<String> folderIds) {
        @SuppressWarnings("unchecked")
        List<Tuple> rows = getEntityManager()
            .createNativeQuery(COUNT_LIVE_CHILDREN, Tuple.class)
            .setParameter("folderIds", folderIds)
            .getResultList();
        return rows;
    }

    /** The bytes of every file inside the folder, subfolders included, except what is in the trash. */
    public long sumLiveFileBytesUnder(String folderId) {
        Number sum = (Number) getEntityManager()
            .createNativeQuery(SUM_LIVE_FILE_BYTES_UNDER)
            .setParameter("folderId", folderId)
            .getSingleResult();
        return sum.longValue();
    }

    /** Levels below the node down to its deepest descendant, counted up to limit at most. */
    public int findSubtreeHeight(String nodeId, int limit) {
        Number height = (Number) getEntityManager()
            .createNativeQuery(SUBTREE_HEIGHT)
            .setParameter("nodeId", nodeId)
            .setParameter("limit", limit)
            .getSingleResult();
        return height.intValue();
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
