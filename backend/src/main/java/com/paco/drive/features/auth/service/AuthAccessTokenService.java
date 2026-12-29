package com.paco.drive.features.auth.service;

import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.error.UnauthenticatedPacoException;
import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.id.PrefixEnum;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.auth.config.AuthConfig;
import com.paco.drive.features.auth.entity.SessionEntity;
import com.paco.drive.infrastructure.crypto.HmacSha256Signer;
import io.quarkus.runtime.Startup;
import jakarta.annotation.PostConstruct;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Duration;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;

/**
 * Access tokens: {@code <sessionId>.<expiry in epoch seconds>.<HMAC-SHA256 of the first two parts>}.
 */
@Logged
@Startup
@ApplicationScoped
@RequiredArgsConstructor
public class AuthAccessTokenService {

    private static final Duration LIFETIME = Duration.ofMinutes(15);

    private static final int KEY_BYTES = 32;

    private static final Pattern FORMAT = Pattern.compile("^(?<payload>(?<sessionId>" + IdGenerator.regexOf(PrefixEnum.SESSION) + ")\\.(?<expiresAt>[0-9]{1,19}))\\.(?<signature>[A-Za-z0-9_-]{43})$");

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

    /** Whole seconds, like the expiry inside the token. */
    public Instant calculateExpiration(Instant issuedAt) {
        Instant expiresAt = issuedAt.plus(LIFETIME);
        return expiresAt.truncatedTo(ChronoUnit.SECONDS);
    }

    public String issue(SessionEntity session, Instant expiresAt) {
        String payload = session.getId() + "." + expiresAt.getEpochSecond();
        String signature = signer.sign(key, payload);
        return payload + "." + signature;
    }

    /** The session of a token this server signed: malformed is UNAUTHENTICATED, unverifiable ACCESS_TOKEN_EXPIRED. */
    public String verifiedSessionId(String token) {
        Matcher matcher = match(token);
        if (!signer.verify(key, matcher.group("payload"), matcher.group("signature"))) {
            throw new PacoException(ErrorCodeEnum.ACCESS_TOKEN_EXPIRED);
        }

        return matcher.group("sessionId");
    }

    /** Checked after the session, because SESSION_REVOKED wins over ACCESS_TOKEN_EXPIRED. */
    public void requireNotExpired(String token, Instant now) {
        Matcher matcher = match(token);
        long expiresAtEpochSeconds = Long.parseLong(matcher.group("expiresAt"));
        Instant expiresAt = Instant.ofEpochSecond(expiresAtEpochSeconds);
        if (!now.isBefore(expiresAt)) {
            throw new PacoException(ErrorCodeEnum.ACCESS_TOKEN_EXPIRED);
        }
    }

    private static Matcher match(String token) {
        Matcher matcher = FORMAT.matcher(token);
        if (!matcher.matches()) {
            throw new UnauthenticatedPacoException();
        }

        return matcher;
    }
}
