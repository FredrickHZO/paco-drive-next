package com.paco.drive.features.me.facade;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.security.CurrentSession;
import com.paco.drive.common.security.VerifiedSession;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.service.AdminAccountPasswordService;
import com.paco.drive.features.auth.enums.SessionEndCauseEnum;
import com.paco.drive.features.auth.service.AuthSessionService;
import com.paco.drive.features.me.dto.request.DtoChangePasswordRequest;
import com.paco.drive.features.me.dto.response.DtoAccountResponse;
import com.paco.drive.features.me.error.CurrentPasswordInvalidPacoException;
import com.paco.drive.features.me.mapper.MeMapper;
import com.paco.drive.features.me.service.MeAccountService;
import com.paco.drive.features.me.service.MePasswordRateLimitService;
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
    private final AdminAccountPasswordService adminAccountPasswordService;
    private final MePasswordRateLimitService mePasswordRateLimitService;
    private final AuthSessionService authSessionService;
    private final SpacesQuotaService spacesQuotaService;
    private final MeMapper meMapper;
    private final Clock clock;

    @Transactional
    public DtoAccountResponse getMe() {
        Instant now = clock.instant();
        String accountId = currentSession.getVerifiedSession().getAccountId();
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
        AccountEntity account = meAccountService.lockCurrent(caller.getAccountId());

        mePasswordRateLimitService.requireNotLimited(account);
        try {
            mePasswordService.requireCurrentPassword(account, request.getCurrentPassword());
        } catch (CurrentPasswordInvalidPacoException wrong) {
            mePasswordRateLimitService.recordFailure(account);
            throw wrong;
        }

        adminAccountPasswordService.setPassword(account, request.getNewPassword());
        mePasswordRateLimitService.recordSuccess(account);
        authSessionService.endOthers(account, caller.getSessionId(), SessionEndCauseEnum.PASSWORD_CHANGED, now);
    }
}
