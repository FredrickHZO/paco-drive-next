package com.paco.drive.features.auth.repository;

import com.paco.drive.features.auth.entity.SessionEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;

@ApplicationScoped
public class SessionRepository implements PanacheRepositoryBase<SessionEntity, String> {
}
