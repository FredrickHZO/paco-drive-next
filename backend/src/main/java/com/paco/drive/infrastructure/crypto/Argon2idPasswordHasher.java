package com.paco.drive.infrastructure.crypto;

import jakarta.enterprise.context.ApplicationScoped;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Base64;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.bouncycastle.crypto.generators.Argon2BytesGenerator;
import org.bouncycastle.crypto.params.Argon2Parameters;

/**
 * Verifies a password against its Argon2id hash, in the standard text format written by {@code hash_password.py}.
 * The cost parameters and the salt are read from the hash itself, so hashes made with other parameters still verify.
 */
@ApplicationScoped
public class Argon2idPasswordHasher {

    /** {@code $argon2id$v=19$m=65536,t=3,p=4$<salt>$<hash>}, salt and hash in base64 without padding. */
    private static final Pattern FORMAT = Pattern.compile(
        "^\\$argon2id\\$v=19"
            + "\\$m=(?<memoryKb>\\d{1,9}),t=(?<iterations>\\d{1,9}),p=(?<parallelism>\\d{1,9})"
            + "\\$(?<salt>[A-Za-z0-9+/]+)\\$(?<hash>[A-Za-z0-9+/]+)$");

    public boolean verify(String hash, String password) {
        Matcher stored = FORMAT.matcher(hash);
        if (!stored.matches()) {
            return false;
        }

        byte[] salt = Base64.getDecoder().decode(stored.group("salt"));
        byte[] expected = Base64.getDecoder().decode(stored.group("hash"));

        Argon2BytesGenerator generator = new Argon2BytesGenerator();
        Argon2Parameters parameters = new Argon2Parameters.Builder(Argon2Parameters.ARGON2_id)
            .withVersion(Argon2Parameters.ARGON2_VERSION_13)
            .withMemoryAsKB(Integer.parseInt(stored.group("memoryKb")))
            .withIterations(Integer.parseInt(stored.group("iterations")))
            .withParallelism(Integer.parseInt(stored.group("parallelism")))
            .withSalt(salt)
            .build();
        generator.init(parameters);
        byte[] actual = new byte[expected.length];
        generator.generateBytes(password.getBytes(StandardCharsets.UTF_8), actual);
        // Constant time: the comparison must not reveal how many leading bytes matched.
        return MessageDigest.isEqual(expected, actual);
    }
}
