package com.paco.drive.infrastructure.crypto;

import jakarta.enterprise.context.ApplicationScoped;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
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

    public boolean verify(byte[] key, String payload, String signature) {
        String expected = sign(key, payload);

        // Constant time: the comparison must not reveal how many leading characters matched.
        boolean matches = MessageDigest.isEqual(expected.getBytes(StandardCharsets.US_ASCII), signature.getBytes(StandardCharsets.US_ASCII));
        return matches;
    }

    private static byte[] mac(byte[] key, String payload) {
        try {
            Mac mac = Mac.getInstance(ALGORITHM);
            SecretKeySpec secretKey = new SecretKeySpec(key, ALGORITHM);
            mac.init(secretKey);
            byte[] result = mac.doFinal(payload.getBytes(StandardCharsets.UTF_8));
            return result;
        } catch (GeneralSecurityException exception) {
            // Every JDK ships HmacSHA256: this cannot happen.
            throw new IllegalStateException(ALGORITHM + " unavailable", exception);
        }
    }
}
