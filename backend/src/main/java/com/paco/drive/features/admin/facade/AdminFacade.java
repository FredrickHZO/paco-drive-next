package com.paco.drive.features.admin.facade;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.dto.response.DtoUserResponse;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.mapper.AdminMapper;
import com.paco.drive.features.admin.service.AdminAccountService;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.service.SpacesQuotaService;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import java.time.Clock;
import java.time.Instant;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class AdminFacade {

    private final AdminAccountService adminAccountService;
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
}
