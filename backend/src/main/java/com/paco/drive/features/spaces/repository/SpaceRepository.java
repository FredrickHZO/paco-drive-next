package com.paco.drive.features.spaces.repository;

import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;

@ApplicationScoped
public class SpaceRepository implements PanacheRepositoryBase<SpaceEntity, String> {

    public SpaceEntity findByOwner(AccountEntity owner) {
        SpaceEntity space = find("owner", owner).singleResult();
        return space;
    }
}
