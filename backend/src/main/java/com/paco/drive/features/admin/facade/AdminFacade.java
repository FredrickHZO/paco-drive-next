package com.paco.drive.features.admin.facade;

import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.pagination.Page;
import com.paco.drive.common.pagination.PageLimit;
import com.paco.drive.features.admin.dto.request.DtoCreateUserRequest;
import com.paco.drive.features.admin.dto.response.DtoUserResponse;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.mapper.AdminMapper;
import com.paco.drive.features.admin.service.AdminAccountService;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.service.SpacesCreationService;
import com.paco.drive.features.spaces.service.SpacesQuotaService;
import jakarta.enterprise.context.ApplicationScoped;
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
    private final SpacesCreationService spacesCreationService;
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

        Map<String, SpaceEntity> spaceByOwnerId = spacesQuotaService.findOwnedBy(page.items());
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
}
