package com.paco.drive.features.admin.facade;

import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.pagination.Page;
import com.paco.drive.common.pagination.PageLimit;
import com.paco.drive.features.admin.dto.request.DtoCreateUserRequest;
import com.paco.drive.features.admin.dto.request.DtoResetPasswordRequest;
import com.paco.drive.features.admin.dto.request.DtoUpdateSettingsRequest;
import com.paco.drive.features.admin.dto.request.DtoUpdateUserRequest;
import com.paco.drive.features.admin.dto.response.DtoSettingsResponse;
import com.paco.drive.features.admin.dto.response.DtoUserResponse;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.entity.SettingsEntity;
import com.paco.drive.features.admin.mapper.AdminMapper;
import com.paco.drive.features.admin.model.AccountUpdate;
import com.paco.drive.features.admin.service.AdminAccountPasswordService;
import com.paco.drive.features.admin.service.AdminSettingsService;
import com.paco.drive.features.admin.service.AdminStorageService;
import com.paco.drive.features.admin.service.AdminAccountService;
import com.paco.drive.features.auth.enums.SessionEndCauseEnum;
import com.paco.drive.features.auth.service.AuthSessionService;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.service.SpacesCreationService;
import com.paco.drive.features.spaces.service.SpacesQuotaService;
import com.paco.drive.features.spaces.service.SpacesRootFolderService;
import jakarta.enterprise.context.ApplicationScoped;
import io.quarkus.arc.NoClassInterceptors;
import jakarta.transaction.Transactional;
import java.time.Clock;
import java.time.Instant;
import java.util.Map;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class AdminFacade {

    private static final long NO_BYTES = 0;

    private final AdminAccountService adminAccountService;
    private final AdminAccountPasswordService adminAccountPasswordService;
    private final AdminSettingsService adminSettingsService;
    private final AdminStorageService adminStorageService;
    private final SpacesCreationService spacesCreationService;
    private final SpacesRootFolderService spacesRootFolderService;
    private final AuthSessionService authSessionService;
    private final SpacesQuotaService spacesQuotaService;
    private final AdminMapper adminMapper;
    private final Clock clock;

    @Transactional
    public DtoUserResponse getUser(String userId) {
        Instant now = clock.instant();
        AccountEntity account = adminAccountService.requireExisting(userId);
        SpaceEntity space = spacesQuotaService.findOwnedBy(account);
        long usedBytes = spacesQuotaService.usedBytes(space, now);

        DtoUserResponse response = adminMapper.toUserResponse(account, space, usedBytes);
        return response;
    }

    @Transactional
    public DtoPageResponse<DtoUserResponse> listUsers(String cursor, Integer limit) {
        Instant now = clock.instant();
        int pageLimit = PageLimit.require(limit);
        Page<AccountEntity> page = adminAccountService.listPage(cursor, pageLimit, now);

        Map<String, SpaceEntity> spaceByOwnerId = spacesQuotaService.findOwnedBy(page.getItems());
        Map<String, Long> usedBytesBySpaceId = spacesQuotaService.usedBytesBySpace(spaceByOwnerId.values(), now);
        String nextCursor = adminAccountService.nextCursor(page, now);

        DtoPageResponse<DtoUserResponse> response = adminMapper.toUserPageResponse(page, spaceByOwnerId, usedBytesBySpaceId, nextCursor);
        return response;
    }

    /** A user account with its space and root folder, in one transaction. */
    @Transactional
    public DtoUserResponse createUser(DtoCreateUserRequest request) {
        Instant now = clock.instant();
        AccountEntity account = adminAccountService.create(request, now);
        SpaceEntity space = spacesCreationService.createFor(account, now);

        // A space created a moment ago holds no files.
        DtoUserResponse response = adminMapper.toUserResponse(account, space, NO_BYTES);
        return response;
    }

    /** The other features follow: the root folder takes the new display name; disabling ends every session. */
    @Transactional
    public DtoUserResponse updateUser(String userId, DtoUpdateUserRequest request) {
        Instant now = clock.instant();
        AccountEntity account = adminAccountService.lockExisting(userId);
        adminAccountService.requireChangeable(account, request);
        AccountUpdate update = adminAccountService.update(account, request);

        if (update.isDisplayNameChanged()) {
            spacesRootFolderService.renameAfterOwner(account);
        }

        if (update.isDisabledNow()) {
            authSessionService.endAll(account, SessionEndCauseEnum.ACCOUNT_DISABLED, now);
        }

        SpaceEntity space = spacesQuotaService.findOwnedBy(account);
        long usedBytes = spacesQuotaService.usedBytes(space, now);
        DtoUserResponse response = adminMapper.toUserResponse(account, space, usedBytes);
        return response;
    }

    /** Every session of the account ends, the admin's own reset excluded (ADMIN_IMMUTABLE). */
    @Transactional
    public void resetPassword(String userId, DtoResetPasswordRequest request) {
        Instant now = clock.instant();
        AccountEntity account = adminAccountService.lockExisting(userId);
        adminAccountPasswordService.requireResettable(account);
        adminAccountPasswordService.setPassword(account, request.getNewPassword());
        authSessionService.endAll(account, SessionEndCauseEnum.PASSWORD_RESET, now);
    }

    @Transactional
    public DtoSettingsResponse getSettings() {
        SettingsEntity settings = adminSettingsService.current();
        DtoSettingsResponse response = adminMapper.toSettingsResponse(settings);
        return response;
    }

    @Transactional
    public DtoSettingsResponse updateSettings(DtoUpdateSettingsRequest request) {
        SettingsEntity settings = adminSettingsService.update(request);
        DtoSettingsResponse response = adminMapper.toSettingsResponse(settings);
        return response;
    }

    /**
     * For the storage probe job: whether the right storage disk is mounted, preparing it at the first start. Not
     * logged by @Logged: it runs every minute; the job logs changes.
     */
    @NoClassInterceptors
    @Transactional
    public boolean probeStorage() {
        boolean available = adminStorageService.probe();
        return available;
    }
}
