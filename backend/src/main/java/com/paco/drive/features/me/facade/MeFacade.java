package com.paco.drive.features.me.facade;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.security.CurrentSession;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.me.dto.response.DtoAccountResponse;
import com.paco.drive.features.me.mapper.MeMapper;
import com.paco.drive.features.me.service.MeAccountService;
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
public class MeFacade {

    private final CurrentSession currentSession;
    private final MeAccountService meAccountService;
    private final SpacesQuotaService spacesQuotaService;
    private final MeMapper meMapper;
    private final Clock clock;

    @Transactional
    public DtoAccountResponse getMe() {
        Instant now = clock.instant();
        String accountId = currentSession.getVerifiedSession().accountId();
        AccountEntity account = meAccountService.findCurrent(accountId);

        SpaceEntity space = spacesQuotaService.findOwnedBy(account);
        long usedBytes = spacesQuotaService.usedBytes(space, now);

        DtoAccountResponse response = meMapper.toAccountResponse(account, space, usedBytes);
        return response;
    }
}
