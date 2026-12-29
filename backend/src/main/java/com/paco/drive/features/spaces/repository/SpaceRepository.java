package com.paco.drive.features.spaces.repository;

import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.LockModeType;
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

    /** The owner's space, locked until the transaction ends: every change to the space's tree takes this lock first. */
    public SpaceEntity lockByOwnerId(String ownerId) {
        SpaceEntity space = find("owner.id", ownerId).withLock(LockModeType.PESSIMISTIC_WRITE).singleResult();
        return space;
    }

    public SpaceEntity findByOwnerId(String ownerId) {
        SpaceEntity space = find("owner.id", ownerId).singleResult();
        return space;
    }
}
