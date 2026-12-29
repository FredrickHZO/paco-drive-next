package com.paco.drive.features.auth.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.auth.entity.RefreshTokenEntity;
import com.paco.drive.features.auth.entity.SessionEntity;
import com.paco.drive.features.auth.mapper.AuthMapper;
import com.paco.drive.features.auth.repository.RefreshTokenRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;
import lombok.RequiredArgsConstructor;

/**
 * Refresh tokens: {@code rt_} + 32 random bytes in base64url. Only their SHA-256 is stored, never the token.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class AuthRefreshTokenService {

    public static final Duration LIFETIME = Duration.ofDays(30);

    private static final String PREFIX = "rt_";
    private static final int RANDOM_BYTES = 32;
    private static final SecureRandom RANDOM = new SecureRandom();

    private final RefreshTokenRepository refreshTokenRepository;
    private final AuthMapper authMapper;

    /** Saves a new token of the session and returns it in clear: the only time it exists outside the client. */
    public String issue(SessionEntity session, Instant now, Instant expiresAt) {
        byte[] bytes = new byte[RANDOM_BYTES];
        RANDOM.nextBytes(bytes);
        String token = PREFIX + Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);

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
}
