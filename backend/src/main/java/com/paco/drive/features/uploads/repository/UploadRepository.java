package com.paco.drive.features.uploads.repository;

import com.paco.drive.features.uploads.entity.UploadEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.Tuple;
import java.time.Instant;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@ApplicationScoped
public class UploadRepository implements PanacheRepositoryBase<UploadEntity, String> {

    // Incomplete and not expired: what reserves quota and disk, and what GET /uploads lists. An upload is expired from
    // the instant expiresAt passes, before the job ends it (contract).
    private static final String INCOMPLETE = "state in ('RECEIVING', 'FINISHING') and (expiresAt is null or expiresAt > :now)";

    private static final String SUM_RESERVED_BYTES_BY_SPACE = """
        SELECT SPACE_ID, SUM(LENGTH) AS RESERVED_BYTES
        FROM UPLOADS
        WHERE SPACE_ID IN (:spaceIds)
            AND STATE IN ('RECEIVING', 'FINISHING')
            AND (EXPIRES_AT IS NULL OR EXPIRES_AT > :now)
        GROUP BY SPACE_ID
        """;

    /** Quota reserved by incomplete uploads: their whole length, until they end. A space without any is 0. */
    public Map<String, Long> sumReservedBytesBySpace(Collection<String> spaceIds, Instant now) {
        Map<String, Long> reservedBytes = new HashMap<>();
        for (String spaceId : spaceIds) {
            reservedBytes.put(spaceId, 0L);
        }

        @SuppressWarnings("unchecked")
        List<Tuple> rows = getEntityManager()
            .createNativeQuery(SUM_RESERVED_BYTES_BY_SPACE, Tuple.class)
            .setParameter("spaceIds", spaceIds)
            .setParameter("now", now)
            .getResultList();
        for (Tuple row : rows) {
            String spaceId = row.get("SPACE_ID", String.class);
            Number sum = row.get("RESERVED_BYTES", Number.class);
            reservedBytes.put(spaceId, sum.longValue());
        }

        return reservedBytes;
    }

    /** Disk promised to incomplete uploads, every account together: the bytes each one has still to receive. */
    public long sumDiskReservedBytes(Instant now) {
        String jpql = "select coalesce(sum(length - offset), 0) from UploadEntity where " + INCOMPLETE;
        Long reserved = getEntityManager()
            .createQuery(jpql, Long.class)
            .setParameter("now", now)
            .getSingleResult();
        return reserved;
    }

    /** The account's incomplete uploads, newest first, ties by ID; size rows. */
    public List<UploadEntity> findIncompleteFirstPage(String accountId, Instant now, int size) {
        List<UploadEntity> uploads = find("account.id = :accountId and " + INCOMPLETE + " order by createdAt desc, id desc",
            Map.of("accountId", accountId, "now", now))
            .range(0, size - 1)
            .list();
        return uploads;
    }

    /** The same list, after the given position. */
    public List<UploadEntity> findIncompletePageAfter(String accountId, Instant now, Instant afterCreatedAt, String afterId, int size) {
        String after = " and (createdAt < :afterCreatedAt or (createdAt = :afterCreatedAt and id < :afterId))";
        List<UploadEntity> uploads = find("account.id = :accountId and " + INCOMPLETE + after + " order by createdAt desc, id desc",
            Map.of("accountId", accountId, "now", now, "afterCreatedAt", afterCreatedAt, "afterId", afterId))
            .range(0, size - 1)
            .list();
        return uploads;
    }
}
