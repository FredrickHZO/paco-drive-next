package com.paco.drive.features.admin.service;

import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.pagination.Page;
import com.paco.drive.common.pagination.PageCursorCodec;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.repository.AccountRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class AdminAccountService {

    private static final String USERS_LIST = "admin.users";
    private static final Map<String, String> NO_FILTERS = Map.of();
    private static final String USERNAME_KEY = "username";

    private final AccountRepository accountRepository;
    private final PageCursorCodec pageCursorCodec;

    /** The account with this ID, or NOT_FOUND. */
    public AccountEntity requireExisting(String userId) {
        AccountEntity account = accountRepository.findById(userId);
        if (account == null) {
            throw new PacoException(ErrorCode.NOT_FOUND);
        }

        return account;
    }

    /** A page of accounts in username order, starting after the cursor's position (first page without a cursor). */
    public Page<AccountEntity> listPage(String cursor, int limit, Instant now) {
        Optional<Map<String, String>> position = pageCursorCodec.decode(cursor, USERS_LIST, NO_FILTERS, now);

        // One more than asked tells whether another page follows.
        int size = limit + 1;
        List<AccountEntity> accounts;
        if (position.isEmpty()) {
            accounts = accountRepository.findFirstPage(size);
        } else {
            String afterUsername = pageCursorCodec.requireValue(position.get(), USERNAME_KEY);
            accounts = accountRepository.findPageAfter(afterUsername, size);
        }

        boolean hasMore = accounts.size() > limit;
        List<AccountEntity> items = hasMore ? accounts.subList(0, limit) : accounts;
        Page<AccountEntity> page = new Page<>(items, hasMore);
        return page;
    }

    /** The cursor of the page after this one, or null when it is the last. */
    public String nextCursor(Page<AccountEntity> page, Instant now) {
        if (!page.hasMore()) {
            return null;
        }

        AccountEntity last = page.items().getLast();
        Map<String, String> after = Map.of(USERNAME_KEY, last.getUsername());
        String cursor = pageCursorCodec.encode(USERS_LIST, NO_FILTERS, after, now);
        return cursor;
    }
}
