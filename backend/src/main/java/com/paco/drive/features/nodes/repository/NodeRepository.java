package com.paco.drive.features.nodes.repository;

import com.paco.drive.features.nodes.entity.NodeEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;

@ApplicationScoped
public class NodeRepository implements PanacheRepositoryBase<NodeEntity, String> {

    // Overdue trash items carry purge_at; their descendants do not, so the tree is walked down from them.
    private static final String SUM_USED_BYTES = """
        WITH RECURSIVE OVERDUE (ID) AS (
            SELECT ID FROM NODES WHERE SPACE_ID = :spaceId AND PURGE_AT <= :now
            UNION ALL
            SELECT CHILD.ID FROM NODES CHILD JOIN OVERDUE ON CHILD.PARENT_ID = OVERDUE.ID
        )
        SELECT COALESCE(SUM(SIZE_BYTES), 0)
        FROM NODES
        WHERE SPACE_ID = :spaceId
            AND TYPE = 'FILE'
            AND ID NOT IN (SELECT ID FROM OVERDUE)
        """;

    /** Bytes of the space's files, trash included, overdue trash items and everything inside them excluded. */
    public long sumUsedBytes(String spaceId, Instant now) {
        Number sum = (Number) getEntityManager()
            .createNativeQuery(SUM_USED_BYTES)
            .setParameter("spaceId", spaceId)
            .setParameter("now", now)
            .getSingleResult();
        return sum.longValue();
    }
}
