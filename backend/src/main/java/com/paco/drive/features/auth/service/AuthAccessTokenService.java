package com.paco.drive.features.auth.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.auth.config.AuthConfig;
import com.paco.drive.features.auth.entity.SessionEntity;
import com.paco.drive.infrastructure.crypto.HmacSha256Signer;
import io.quarkus.runtime.Startup;
import jakarta.annotation.PostConstruct;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import lombok.RequiredArgsConstructor;

/**
 * Access tokens: {@code <sessionId>.<expiry in epoch seconds>.<HMAC-SHA256 of the first two parts>}.
 */
@Logged
@Startup
@ApplicationScoped
@RequiredArgsConstructor
public class AuthAccessTokenService {

    public static final Duration LIFETIME = Duration.ofMinutes(15);

    private static final int KEY_BYTES = 32;

    private final AuthConfig authConfig;
    private final HmacSha256Signer signer;

    private byte[] key;

    // At startup: a server must never run with a short or broken key. The message never contains the value.
    @PostConstruct
    void decodeKey() {
        try {
            key = Base64.getDecoder().decode(authConfig.getAccessTokenKey());
        } catch (IllegalArgumentException notBase64) {
            throw new IllegalStateException("paco.auth.access-token-key is not valid base64");
        }

        if (key.length != KEY_BYTES) {
            throw new IllegalStateException("paco.auth.access-token-key must be " + KEY_BYTES + " bytes");
        }
    }

    public String issue(SessionEntity session, Instant expiresAt) {
        String payload = session.getId() + "." + expiresAt.getEpochSecond();
        String signature = signer.sign(key, payload);
        return payload + "." + signature;
    }
}
