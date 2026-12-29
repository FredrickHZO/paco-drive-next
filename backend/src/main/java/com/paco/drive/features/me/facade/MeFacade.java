package com.paco.drive.features.me.facade;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.security.CurrentSession;
import com.paco.drive.common.security.VerifiedSession;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.auth.enums.SessionEndCause;
import com.paco.drive.features.auth.service.AuthSessionService;
import com.paco.drive.features.me.dto.request.DtoChangePasswordRequest;
import com.paco.drive.features.me.dto.response.DtoAccountResponse;
import com.paco.drive.features.me.mapper.MeMapper;
import com.paco.drive.features.me.service.MeAccountService;
import com.paco.drive.features.me.service.MePasswordService;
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
    private final MePasswordService mePasswordService;
    private final AuthSessionService authSessionService;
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

    /** The caller's other sessions end; this one stays logged in (contract). */
    @Transactional
    public void changePassword(DtoChangePasswordRequest request) {
        Instant now = clock.instant();
        VerifiedSession caller = currentSession.getVerifiedSession();
        AccountEntity account = meAccountService.lockCurrent(caller.accountId());

        mePasswordService.requireNotLimited(account);
        mePasswordService.requireCurrentPassword(account, request.getCurrentPassword());
        mePasswordService.changePassword(account, request.getNewPassword());
        authSessionService.endOthers(account, caller.sessionId(), SessionEndCause.PASSWORD_CHANGED, now);
    }
}
