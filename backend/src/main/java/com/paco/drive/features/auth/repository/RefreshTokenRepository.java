package com.paco.drive.features.auth.repository;

import com.paco.drive.features.auth.entity.RefreshTokenEntity;
import com.paco.drive.features.auth.entity.SessionEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import java.util.Optional;

@ApplicationScoped
public class RefreshTokenRepository implements PanacheRepositoryBase<RefreshTokenEntity, String> {

    // Only the ID, not the entity: the row is loaded after the session is locked, so it is never read stale.
    public Optional<String> findSessionIdByTokenHash(String tokenHash) {
        Optional<String> sessionId = getEntityManager()
            .createQuery("select token.session.id from RefreshTokenEntity token where token.tokenHash = :tokenHash", String.class)
            .setParameter("tokenHash", tokenHash)
            .getResultStream()
            .findFirst();
        return sessionId;
    }

    /** The session's only token not rotated yet. */
    public RefreshTokenEntity findCurrent(SessionEntity session) {
        RefreshTokenEntity current = find("session = ?1 and rotatedAt is null", session).singleResult();
        return current;
    }

    /** Deletes every token, rotated or not, that expired before the cutoff; returns how many. */
    public long deleteExpiredBefore(Instant cutoff) {
        long deleted = delete("expiresAt < ?1", cutoff);
        return deleted;
    }
}
