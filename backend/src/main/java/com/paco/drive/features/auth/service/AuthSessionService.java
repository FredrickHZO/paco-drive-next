package com.paco.drive.features.auth.service;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.repository.AccountRepository;
import com.paco.drive.features.auth.entity.SessionEntity;
import com.paco.drive.features.auth.enums.RefreshTokenTransport;
import com.paco.drive.features.auth.enums.SessionEndCause;
import com.paco.drive.features.auth.mapper.AuthMapper;
import com.paco.drive.features.auth.repository.SessionRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;

@Logged
@JBossLog
@ApplicationScoped
@RequiredArgsConstructor
public class AuthSessionService {

    private final SessionRepository sessionRepository;
    private final AccountRepository accountRepository;
    private final IdGenerator idGenerator;
    private final AuthMapper authMapper;

    /** A successful login: a new session, and the login time on the account. */
    public SessionEntity login(
        AccountEntity account,
        RefreshTokenTransport transport,
        String deviceName,
        Instant now
    ) {
        String id = idGenerator.newId(IdGenerator.SESSION);
        SessionEntity session = authMapper.toSessionEntity(id, account, transport, deviceName, now);
        sessionRepository.persist(session);

        account.setLastLoginAt(now);
        accountRepository.persist(account);

        log.infof("Session %s started for account %s (%s)", id, account.getId(), transport);
        return session;
    }

    /** A live session, or SESSION_REVOKED with why it is not: unknown (invalidToken) or ended (its stored cause). */
    public SessionEntity requireLive(String sessionId) {
        SessionEntity session = sessionRepository.findById(sessionId);
        if (session == null) {
            throw revoked(SessionEndCause.INVALID_TOKEN);
        }

        if (session.getEndedAt() != null) {
            throw revoked(session.getEndCause());
        }

        return session;
    }

    private static PacoException revoked(SessionEndCause cause) {
        ErrorEnvelope.Details details = ErrorEnvelope.Details
            .builder()
            .cause(cause.getValue())
            .build();
        return new PacoException(ErrorCode.SESSION_REVOKED, details);
    }
}
