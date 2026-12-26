package com.paco.drive.infrastructure.crypto;

import jakarta.enterprise.context.ApplicationScoped;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.util.Base64;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

/**
 * HMAC-SHA256 signatures, in base64url without padding (43 characters).
 */
@ApplicationScoped
public class HmacSha256Signer {

    private static final String ALGORITHM = "HmacSHA256";

    public String sign(byte[] key, String payload) {
        byte[] mac = mac(key, payload);
        String signature = Base64.getUrlEncoder().withoutPadding().encodeToString(mac);
        return signature;
    }

    private static byte[] mac(byte[] key, String payload) {
        try {
            Mac mac = Mac.getInstance(ALGORITHM);
            mac.init(new SecretKeySpec(key, ALGORITHM));
            byte[] result = mac.doFinal(payload.getBytes(StandardCharsets.UTF_8));
            return result;
        } catch (GeneralSecurityException exception) {
            // Every JDK ships HmacSHA256: this cannot happen.
            throw new IllegalStateException(ALGORITHM + " unavailable", exception);
        }
    }
}
