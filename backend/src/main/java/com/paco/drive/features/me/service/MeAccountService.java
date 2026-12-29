package com.paco.drive.features.me.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.repository.AccountRepository;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class MeAccountService {

    private final AccountRepository accountRepository;

    /** The caller's account: it exists, because its session is live and deleting an account deletes its sessions. */
    public AccountEntity findCurrent(String accountId) {
        AccountEntity account = accountRepository.findById(accountId);
        return account;
    }

    /** The caller's account, locked until the transaction ends. */
    public AccountEntity lockCurrent(String accountId) {
        AccountEntity account = accountRepository.findByIdForUpdate(accountId);
        return account;
    }
}
