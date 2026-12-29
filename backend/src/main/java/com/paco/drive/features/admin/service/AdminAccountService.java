package com.paco.drive.features.admin.service;

import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.id.Prefix;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.naming.NodeNames;
import com.paco.drive.common.pagination.Page;
import com.paco.drive.common.pagination.PageCursorCodec;
import com.paco.drive.features.admin.dto.request.DtoCreateUserRequest;
import com.paco.drive.features.admin.dto.request.DtoPermissionsRequest;
import com.paco.drive.features.admin.dto.request.DtoUpdateUserRequest;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.enums.AccountRole;
import com.paco.drive.features.admin.mapper.AdminMapper;
import com.paco.drive.features.admin.model.AccountUpdate;
import com.paco.drive.features.admin.repository.AccountRepository;
import com.paco.drive.infrastructure.crypto.Argon2idPasswordHasher;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.PersistenceException;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;
import org.hibernate.exception.ConstraintViolationException;

@Logged
@JBossLog
@ApplicationScoped
@RequiredArgsConstructor
public class AdminAccountService {

    private static final String USERS_LIST = "admin.users";
    private static final Map<String, String> NO_FILTERS = Map.of();
    private static final String USERNAME_KEY = "username";
    private static final String USERNAME_UNIQUE = "accounts_username_unique";

    private final AccountRepository accountRepository;
    private final PageCursorCodec pageCursorCodec;
    private final Argon2idPasswordHasher passwordHasher;
    private final IdGenerator idGenerator;
    private final AdminMapper adminMapper;

    /** The account with this ID, or NOT_FOUND. */
    public AccountEntity requireExisting(String userId) {
        AccountEntity account = accountRepository.findById(userId);
        if (account == null) {
            throw new PacoException(ErrorCode.NOT_FOUND);
        }

        return account;
    }

    /** The account with this ID, locked until the transaction ends, or NOT_FOUND. */
    public AccountEntity lockExisting(String userId) {
        AccountEntity account = accountRepository.findByIdForUpdate(userId);
        if (account == null) {
            throw new PacoException(ErrorCode.NOT_FOUND);
        }

        return account;
    }

    /** The admin account keeps its permissions, quota and enabled state: a body that sends any of them is refused. */
    public void requireChangeable(AccountEntity account, DtoUpdateUserRequest request) {
        if (account.getRole() != AccountRole.ADMIN) {
            return;
        }

        // Refused even with the current values (contract).
        boolean touchesImmutable = request.getPermissions() != null || request.getQuotaBytes() != null || request.getDisabled() != null;
        if (touchesImmutable) {
            throw new PacoException(ErrorCode.ADMIN_IMMUTABLE);
        }
    }

    /**
     * Applies the fields the request sends. Disabling bumps the signing epoch, so the account's signed URLs die with
     * its sessions; the display name is stored in NFC. Says what other features must follow.
     */
    public AccountUpdate update(AccountEntity account, DtoUpdateUserRequest request) {
        boolean displayNameChanged = false;
        if (request.getDisplayName() != null) {
            String displayName = NodeNames.normalize(request.getDisplayName());
            displayNameChanged = !displayName.equals(account.getDisplayName());
            account.setDisplayName(displayName);
        }

        if (request.getPermissions() != null) {
            account.setCanRead(request.getPermissions().getRead());
            account.setCanWrite(request.getPermissions().getWrite());
        }

        if (request.getQuotaBytes() != null) {
            account.setQuotaBytes(request.getQuotaBytes());
        }

        boolean disabledNow = false;
        if (request.getDisabled() != null) {
            disabledNow = request.getDisabled() && !account.getDisabled();
            account.setDisabled(request.getDisabled());
        }

        if (disabledNow) {
            account.setSigningEpoch(account.getSigningEpoch() + 1);
        }

        accountRepository.persist(account);
        log.infof("Account %s updated", account.getId());

        AccountUpdate update = adminMapper.toAccountUpdate(displayNameChanged, disabledNow);
        return update;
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
        Page<AccountEntity> page = adminMapper.toAccountPage(items, hasMore);
        return page;
    }

    /** The cursor of the page after this one, or null when it is the last. */
    public String nextCursor(Page<AccountEntity> page, Instant now) {
        if (!page.isMore()) {
            return null;
        }

        AccountEntity last = page.getItems().getLast();
        Map<String, String> after = Map.of(USERNAME_KEY, last.getUsername());
        String cursor = pageCursorCodec.encode(USERS_LIST, NO_FILTERS, after, now);
        return cursor;
    }

    /** A new user account. The display name defaults to the username and is stored in NFC, like every name. */
    public AccountEntity create(DtoCreateUserRequest request, Instant now) {
        if (accountRepository.existsByUsername(request.getUsername())) {
            throw new PacoException(ErrorCode.USERNAME_TAKEN);
        }

        String displayName = request.getUsername();
        if (request.getDisplayName() != null) {
            displayName = NodeNames.normalize(request.getDisplayName());
        }

        String passwordHash = passwordHasher.hash(request.getPassword());
        String id = idGenerator.newId(Prefix.ACCOUNT);
        DtoPermissionsRequest permissions = request.getPermissions();

        AccountEntity account = adminMapper.toAccountEntity(id, request.getUsername(), displayName, permissions.getRead(), permissions.getWrite(), request.getQuotaBytes(), passwordHash, now);
        try {
            accountRepository.persistNow(account);
        } catch (PersistenceException failed) {
            // Two requests for one username at once: the check above let both through, the unique constraint did not.
            if (isUsernameTaken(failed)) {
                throw new PacoException(ErrorCode.USERNAME_TAKEN);
            }
            throw failed;
        }

        log.infof("Account %s created: %s", id, request.getUsername());
        return account;
    }

    // Hibernate's ConstraintViolationException is itself a PersistenceException: the failure, not its cause.
    private static boolean isUsernameTaken(PersistenceException failed) {
        if (!(failed instanceof ConstraintViolationException violation)) {
            return false;
        }
        return USERNAME_UNIQUE.equals(violation.getConstraintName());
    }
}
