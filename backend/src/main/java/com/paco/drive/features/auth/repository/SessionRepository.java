package com.paco.drive.features.auth.repository;

import com.paco.drive.features.auth.entity.SessionEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.LockModeType;

@ApplicationScoped
public class SessionRepository implements PanacheRepositoryBase<SessionEntity, String> {

    /** SELECT ... FOR UPDATE: two refreshes of the same session are decided one after the other. */
    public SessionEntity findByIdForUpdate(String id) {
        SessionEntity session = findById(id, LockModeType.PESSIMISTIC_WRITE);
        return session;
    }
}
