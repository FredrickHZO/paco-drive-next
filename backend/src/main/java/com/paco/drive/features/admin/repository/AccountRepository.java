package com.paco.drive.features.admin.repository;

import com.paco.drive.features.admin.entity.AccountEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import java.util.Optional;

@ApplicationScoped
public class AccountRepository implements PanacheRepositoryBase<AccountEntity, String> {

    public Optional<AccountEntity> findByUsername(String username) {
        Optional<AccountEntity> account = find("username", username).firstResultOptional();
        return account;
    }
}
