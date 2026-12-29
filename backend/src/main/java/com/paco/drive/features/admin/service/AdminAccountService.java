package com.paco.drive.features.admin.service;

import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.repository.AccountRepository;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class AdminAccountService {

    private final AccountRepository accountRepository;

    /** The account with this ID, or NOT_FOUND. */
    public AccountEntity requireExisting(String userId) {
        AccountEntity account = accountRepository.findById(userId);
        if (account == null) {
            throw new PacoException(ErrorCode.NOT_FOUND);
        }

        return account;
    }
}
