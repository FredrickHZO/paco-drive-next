package com.paco.drive.features.auth.repository;

import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.auth.entity.SessionEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.LockModeType;
import java.time.Instant;
import java.util.List;

@ApplicationScoped
public class SessionRepository implements PanacheRepositoryBase<SessionEntity, String> {

    /** SELECT ... FOR UPDATE: two refreshes of the same session are decided one after the other. */
    public SessionEntity findByIdForUpdate(String id) {
        SessionEntity session = findById(id, LockModeType.PESSIMISTIC_WRITE);
        return session;
    }

    /** Deletes the sessions that ended before the cutoff, and their refresh tokens with them (cascade); returns how many. */
    public long deleteEndedBefore(Instant cutoff) {
        long deleted = delete("endedAt < ?1", cutoff);
        return deleted;
    }

    /** Deletes the live sessions with no refresh token left: nobody can use or refresh them; returns how many. */
    public long deleteLiveWithoutTokens() {
        int deleted = getEntityManager()
            .createQuery("delete from SessionEntity session where session.endedAt is null and not exists (select token from RefreshTokenEntity token where token.session = session)")
            .executeUpdate();
        return deleted;
    }

    public List<SessionEntity> findLiveByAccount(AccountEntity account) {
        List<SessionEntity> sessions = list("account = ?1 and endedAt is null", account);
        return sessions;
    }
}
