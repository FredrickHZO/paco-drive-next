package com.paco.drive.features.admin.repository;

import com.paco.drive.features.admin.entity.AccountEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.LockModeType;
import java.util.List;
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

    /** The first size accounts in username order. */
    public List<AccountEntity> findFirstPage(int size) {
        List<AccountEntity> accounts = find("order by username").range(0, size - 1).list();
        return accounts;
    }

    /** The first size accounts whose username comes after the given one, in username order. */
    public List<AccountEntity> findPageAfter(String afterUsername, int size) {
        List<AccountEntity> accounts = find("username > ?1 order by username", afterUsername).range(0, size - 1).list();
        return accounts;
    }

    public boolean existsByUsername(String username) {
        long count = count("username", username);
        return count > 0;
    }

    /** Inserts at once, so a username taken by a concurrent request fails here, on accounts_username_unique. */
    public void persistNow(AccountEntity account) {
        persistAndFlush(account);
    }
}
