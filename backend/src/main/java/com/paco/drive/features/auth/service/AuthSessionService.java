package com.paco.drive.features.auth.service;

import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.id.PrefixEnum;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.auth.config.AuthConfig;
import com.paco.drive.features.admin.repository.AccountRepository;
import com.paco.drive.features.auth.entity.RefreshTokenEntity;
import com.paco.drive.features.auth.entity.SessionEntity;
import com.paco.drive.features.auth.enums.RefreshTokenTransportEnum;
import com.paco.drive.features.auth.enums.SessionEndCauseEnum;
import com.paco.drive.common.error.UnauthenticatedPacoException;
import com.paco.drive.features.auth.error.SessionRevokedPacoException;
import com.paco.drive.features.auth.error.TokenReusedPacoException;
import com.paco.drive.features.auth.mapper.AuthMapper;
import com.paco.drive.features.auth.repository.SessionRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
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
    private final AuthConfig authConfig;

    /** A successful login: a new session, and the login time on the account. */
    public SessionEntity login(
        AccountEntity account,
        RefreshTokenTransportEnum transport,
        String deviceName,
        Instant now
    ) {
        String id = idGenerator.newId(PrefixEnum.SESSION);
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
            throw new SessionRevokedPacoException(SessionEndCauseEnum.INVALID_TOKEN);
        }

        if (session.getEndedAt() != null) {
            throw new SessionRevokedPacoException(session.getEndCause());
        }

        return session;
    }

    /**
     * The token's session, locked until the transaction ends, if the token may refresh it: sent through the session's
     * transport (otherwise it counts as missing and revokes nothing) and the session is live.
     */
    public SessionEntity lockForRefresh(String sessionId, RefreshTokenTransportEnum presentedTransport) {
        SessionEntity session = sessionRepository.findByIdForUpdate(sessionId);
        if (session.getTransport() != presentedTransport) {
            throw new UnauthenticatedPacoException();
        }

        if (session.getEndedAt() != null) {
            throw new SessionRevokedPacoException(session.getEndCause());
        }

        return session;
    }

    /** A rotated token past its grace means it was stolen: the whole session ends. */
    public void endIfReused(SessionEntity session, RefreshTokenEntity presented, Instant now) {
        if (presented.getRotatedAt() == null) {
            return;
        }

        Instant graceEnd = presented.getRotatedAt().plus(AuthRefreshTokenService.GRACE);
        if (now.isBefore(graceEnd)) {
            return;
        }

        log.warnf("Session %s: a rotated refresh token was reused", session.getId());
        end(session, SessionEndCauseEnum.TOKEN_REUSED, now);
        throw new TokenReusedPacoException();
    }

    /** Ends a live session for good: its access and refresh tokens stop working at once. */
    public void end(SessionEntity session, SessionEndCauseEnum cause, Instant now) {
        session.setEndedAt(now);
        session.setEndCause(cause);
        sessionRepository.persist(session);

        log.infof("Session %s ended: %s", session.getId(), cause.getValue());
    }

    /** Ended sessions are kept for a while to answer SESSION_REVOKED with their cause; after that they are deleted. */
    public void purgeEnded(Instant now) {
        Instant cutoff = now.minus(authConfig.getCleanupKeepFor());
        long deleted = sessionRepository.deleteEndedBefore(cutoff);
        log.infof("Deleted %d sessions ended before %s", deleted, cutoff);
    }

    /** A live session whose last refresh token was deleted can never be used again: it goes too. */
    public void purgeAbandoned() {
        long deleted = sessionRepository.deleteLiveWithoutTokens();
        log.infof("Deleted %d live sessions without refresh tokens", deleted);
    }

    /** Ends every live session of the account except the kept one (a password change keeps the caller logged in). */
    public void endOthers(AccountEntity account, String keptSessionId, SessionEndCauseEnum cause, Instant now) {
        endLiveSessions(account, Optional.of(keptSessionId), cause, now);
    }

    /** Ends every live session of the account: an admin reset, a disabled account. */
    public void endAll(AccountEntity account, SessionEndCauseEnum cause, Instant now) {
        endLiveSessions(account, Optional.empty(), cause, now);
    }

    private void endLiveSessions(AccountEntity account, Optional<String> keptSessionId, SessionEndCauseEnum cause, Instant now) {
        List<SessionEntity> sessions = sessionRepository.findLiveByAccount(account);
        for (SessionEntity session : sessions) {
            boolean kept = keptSessionId.isPresent() && keptSessionId.get().equals(session.getId());
            if (kept) {
                continue;
            }

            end(session, cause, now);
        }
    }
}
