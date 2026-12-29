package com.paco.drive.features.admin.repository;

import com.paco.drive.features.admin.entity.AccountEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.LockModeType;
import java.util.Optional;

@ApplicationScoped
public class AccountRepository implements PanacheRepositoryBase<AccountEntity, String> {

    public Optional<AccountEntity> findByUsername(String username) {
        Optional<AccountEntity> account = find("username", username).firstResultOptional();
        return account;
    }

    /** SELECT ... FOR UPDATE: two password changes of one account are decided one after the other. */
    public AccountEntity findByIdForUpdate(String id) {
        AccountEntity account = findById(id, LockModeType.PESSIMISTIC_WRITE);
        return account;
    }
}
