package com.paco.drive.features.admin.mapper;

import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.pagination.Page;
import com.paco.drive.features.admin.dto.response.DtoSettingsResponse;
import com.paco.drive.features.admin.dto.response.DtoUserResponse;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.entity.SettingsEntity;
import com.paco.drive.features.admin.enums.AccountRole;
import com.paco.drive.features.admin.model.AccountUpdate;
import com.paco.drive.features.me.mapper.MeMapper;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;

/**
 * Builds the responses of the admin feature.
 */
@ApplicationScoped
@RequiredArgsConstructor
public class AdminMapper {

    private final MeMapper meMapper;

    public DtoUserResponse toUserResponse(AccountEntity account, SpaceEntity space, long usedBytes) {
        DtoUserResponse response = new DtoUserResponse();
        meMapper.fillAccountFields(response, account, space, usedBytes);
        response.setDisabled(account.getDisabled());
        response.setCreatedAt(account.getCreatedAt());
        response.setLastLoginAt(account.getLastLoginAt());
        return response;
    }

    public DtoPageResponse<DtoUserResponse> toUserPageResponse(
        Page<AccountEntity> page,
        Map<String, SpaceEntity> spaceByOwnerId,
        Map<String, Long> usedBytesBySpaceId,
        String nextCursor
    ) {
        List<DtoUserResponse> items = new ArrayList<>();
        for (AccountEntity account : page.getItems()) {
            SpaceEntity space = spaceByOwnerId.get(account.getId());
            long usedBytes = usedBytesBySpaceId.get(space.getId());
            DtoUserResponse item = toUserResponse(account, space, usedBytes);
            items.add(item);
        }

        DtoPageResponse<DtoUserResponse> response = new DtoPageResponse<>();
        response.setItems(items);
        response.setNextCursor(nextCursor);
        return response;
    }

    /** A new user account: never the admin (there is one, created by the setup script), never disabled. */
    public AccountEntity toAccountEntity(
        String id,
        String username,
        String displayName,
        boolean canRead,
        boolean canWrite,
        long quotaBytes,
        String passwordHash,
        Instant createdAt
    ) {
        AccountEntity account = new AccountEntity();
        account.setId(id);
        account.setUsername(username);
        account.setDisplayName(displayName);
        account.setRole(AccountRole.USER);
        account.setCanRead(canRead);
        account.setCanWrite(canWrite);
        account.setQuotaBytes(quotaBytes);
        account.setDisabled(false);
        account.setPasswordHash(passwordHash);
        account.setSigningEpoch(0);
        account.setCreatedAt(createdAt);
        return account;
    }

    public DtoSettingsResponse toSettingsResponse(SettingsEntity settings) {
        DtoSettingsResponse response = new DtoSettingsResponse();
        response.setTrashRetentionDays(settings.getTrashRetentionDays());
        return response;
    }

    public Page<AccountEntity> toAccountPage(List<AccountEntity> items, boolean more) {
        Page<AccountEntity> page = new Page<>();
        page.setItems(items);
        page.setMore(more);
        return page;
    }

    public AccountUpdate toAccountUpdate(boolean displayNameChanged, boolean disabledNow) {
        AccountUpdate update = new AccountUpdate();
        update.setDisplayNameChanged(displayNameChanged);
        update.setDisabledNow(disabledNow);
        return update;
    }
}
