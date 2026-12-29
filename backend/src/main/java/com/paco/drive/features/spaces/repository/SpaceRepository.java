package com.paco.drive.features.spaces.repository;

import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import java.util.List;

@ApplicationScoped
public class SpaceRepository implements PanacheRepositoryBase<SpaceEntity, String> {

    public SpaceEntity findByOwner(AccountEntity owner) {
        SpaceEntity space = find("owner", owner).singleResult();
        return space;
    }

    public List<SpaceEntity> findByOwners(List<AccountEntity> owners) {
        List<SpaceEntity> spaces = list("owner in ?1", owners);
        return spaces;
    }

    public SpaceEntity findByOwnerId(String ownerId) {
        SpaceEntity space = find("owner.id", ownerId).singleResult();
        return space;
    }
}
