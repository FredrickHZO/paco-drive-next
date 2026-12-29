package com.paco.drive.features.auth.service;

import com.paco.drive.common.id.PrefixEnum;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.auth.config.AuthConfig;
import com.paco.drive.features.auth.dto.request.DtoRefreshTokenRequest;
import com.paco.drive.features.auth.entity.RefreshTokenEntity;
import com.paco.drive.features.auth.entity.SessionEntity;
import com.paco.drive.features.auth.enums.RefreshTokenTransportEnum;
import com.paco.drive.features.auth.enums.SessionEndCauseEnum;
import com.paco.drive.common.error.UnauthenticatedPacoException;
import com.paco.drive.features.auth.error.SessionRevokedPacoException;
import com.paco.drive.features.auth.mapper.AuthMapper;
import com.paco.drive.features.auth.model.PresentedRefreshToken;
import com.paco.drive.features.auth.repository.RefreshTokenRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.HexFormat;
import java.util.Optional;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;

/**
 * Refresh tokens: {@code rt_} + 32 random bytes in base64url. Only their SHA-256 is stored, never the token.
 */
@Logged
@JBossLog
@ApplicationScoped
@RequiredArgsConstructor
public class AuthRefreshTokenService {

    private static final Duration LIFETIME = Duration.ofDays(30);

    /** A rotated token still refreshes for this long: two tabs, a retried request. */
    public static final Duration GRACE = Duration.ofSeconds(30);

    private static final int RANDOM_BYTES = 32;
    private static final SecureRandom RANDOM = new SecureRandom();
    // 32 random bytes are 43 base64url characters without padding.
    private static final Pattern FORMAT = Pattern.compile("^" + Pattern.quote(PrefixEnum.REFRESH_TOKEN.getValue()) + "[A-Za-z0-9_-]{43}$");

    private final RefreshTokenRepository refreshTokenRepository;
    private final AuthMapper authMapper;
    private final AuthConfig authConfig;

    /** Whole seconds, like the cookie's Max-Age. */
    public Instant calculateExpiration(Instant issuedAt) {
        Instant expiresAt = issuedAt.plus(LIFETIME);
        return expiresAt.truncatedTo(ChronoUnit.SECONDS);
    }

    /** Saves a new token of the session and returns it in clear: the only time it exists outside the client. */
    public String issue(SessionEntity session, Instant now, Instant expiresAt) {
        byte[] bytes = new byte[RANDOM_BYTES];
        RANDOM.nextBytes(bytes);
        String token = PrefixEnum.REFRESH_TOKEN.getValue() + Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);

        String tokenHash = sha256Hex(token);
        RefreshTokenEntity refreshToken = authMapper.toRefreshTokenEntity(tokenHash, session, now, expiresAt);
        refreshTokenRepository.persist(refreshToken);
        return token;
    }

    private static String sha256Hex(String token) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(token.getBytes(StandardCharsets.US_ASCII));
            return HexFormat.of().formatHex(hash);
        } catch (NoSuchAlgorithmException exception) {
            // Every JDK ships SHA-256: this cannot happen.
            throw new IllegalStateException("SHA-256 unavailable", exception);
        }
    }

    /** The token a request presented: the cookie wins when both are sent (contract); with neither, UNAUTHENTICATED. */
    public PresentedRefreshToken requirePresented(String cookieToken, DtoRefreshTokenRequest request) {
        if (cookieToken != null && !cookieToken.isEmpty()) {
            return authMapper.toPresentedRefreshToken(cookieToken, RefreshTokenTransportEnum.COOKIE);
        }

        if (request != null && request.getRefreshToken() != null) {
            return authMapper.toPresentedRefreshToken(request.getRefreshToken(), RefreshTokenTransportEnum.BODY);
        }

        throw new UnauthenticatedPacoException();
    }

    /** The session a presented token belongs to; a malformed or unknown token is SESSION_REVOKED (invalidToken). */
    public String requireSessionIdOf(String token) {
        if (!FORMAT.matcher(token).matches()) {
            throw new SessionRevokedPacoException(SessionEndCauseEnum.INVALID_TOKEN);
        }

        String tokenHash = sha256Hex(token);
        Optional<String> sessionId = refreshTokenRepository.findSessionIdByTokenHash(tokenHash);
        return sessionId.orElseThrow(() -> new SessionRevokedPacoException(SessionEndCauseEnum.INVALID_TOKEN));
    }

    /** The presented token's row, read after its session is locked. */
    public RefreshTokenEntity findPresented(String token) {
        String tokenHash = sha256Hex(token);
        RefreshTokenEntity presented = refreshTokenRepository.findById(tokenHash);
        return presented;
    }

    /** An expired token, rotated or not, is SESSION_REVOKED (expired) and revokes nothing. */
    public void requireNotExpired(RefreshTokenEntity presented, Instant now) {
        if (now.isBefore(presented.getExpiresAt())) {
            return;
        }

        throw new SessionRevokedPacoException(SessionEndCauseEnum.EXPIRED);
    }

    /** Rotates the session's current token, whichever token was presented, and returns the new one in clear. */
    public String rotateCurrent(SessionEntity session, Instant now, Instant expiresAt) {
        RefreshTokenEntity current = refreshTokenRepository.findCurrent(session);
        current.setRotatedAt(now);
        refreshTokenRepository.persist(current);

        String token = issue(session, now, expiresAt);
        return token;
    }

    /** Tokens past their expiry are kept for a while to answer expired or tokenReused; after that they are deleted. */
    public void purgeExpired(Instant now) {
        Instant cutoff = now.minus(authConfig.getCleanupKeepFor());
        long deleted = refreshTokenRepository.deleteExpiredBefore(cutoff);
        log.infof("Deleted %d refresh tokens expired before %s", deleted, cutoff);
    }
}
