package com.paco.drive.features.nodes.repository;

import com.paco.drive.features.nodes.entity.NodeEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@ApplicationScoped
public class NodeRepository implements PanacheRepositoryBase<NodeEntity, String> {

    private static final int SPACE_ID_COLUMN = 0;
    private static final int SUM_COLUMN = 1;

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
}
