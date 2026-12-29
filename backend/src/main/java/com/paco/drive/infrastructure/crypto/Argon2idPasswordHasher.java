package com.paco.drive.infrastructure.crypto;

import jakarta.enterprise.context.ApplicationScoped;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.text.Normalizer;
import java.util.Base64;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.bouncycastle.crypto.generators.Argon2BytesGenerator;
import org.bouncycastle.crypto.params.Argon2Parameters;

/**
 * Argon2id password hashes in the standard text format, the one {@code hash_password.py} writes too. Verifying reads
 * the cost parameters and the salt from the hash itself, so hashes made with other parameters still verify.
 * Passwords are NFC-normalised here, never trimmed (contract): callers pass them as received, so none can forget it
 * and lock a user out whose keyboard sends an accent as a separate character.
 */
@ApplicationScoped
public class Argon2idPasswordHasher {

    // RFC 9106's second recommended option (64 MiB, 3 passes, 4 lanes), also argon2-cffi's defaults.
    // If you change them, regenerate AuthCredentialsService.UNKNOWN_USERNAME_HASH with the same values: an unknown
    // username must take as long to check as a known one.
    private static final int MEMORY_KB = 65536;
    private static final int ITERATIONS = 3;
    private static final int PARALLELISM = 4;
    private static final int SALT_BYTES = 16;
    private static final int HASH_BYTES = 32;

    /** {@code $argon2id$v=19$m=65536,t=3,p=4$<salt>$<hash>}, salt and hash in base64 without padding. */
    private static final Pattern FORMAT = Pattern.compile(
        "^\\$argon2id\\$v=19"
            + "\\$m=(?<memoryKb>\\d{1,9}),t=(?<iterations>\\d{1,9}),p=(?<parallelism>\\d{1,9})"
            + "\\$(?<salt>[A-Za-z0-9+/]+)\\$(?<hash>[A-Za-z0-9+/]+)$");

    private static final SecureRandom RANDOM = new SecureRandom();

    /** A new hash with a random salt. */
    public String hash(String password) {
        byte[] salt = new byte[SALT_BYTES];
        RANDOM.nextBytes(salt);
        byte[] hash = derive(password, salt, MEMORY_KB, ITERATIONS, PARALLELISM, HASH_BYTES);

        Base64.Encoder base64 = Base64.getEncoder().withoutPadding();
        String encodedSalt = base64.encodeToString(salt);
        String encodedHash = base64.encodeToString(hash);
        return "$argon2id$v=19$m=" + MEMORY_KB + ",t=" + ITERATIONS + ",p=" + PARALLELISM + "$" + encodedSalt + "$" + encodedHash;
    }

    public boolean verify(String hash, String password) {
        Matcher stored = FORMAT.matcher(hash);
        if (!stored.matches()) {
            return false;
        }

        byte[] salt = Base64.getDecoder().decode(stored.group("salt"));
        byte[] expected = Base64.getDecoder().decode(stored.group("hash"));
        int memoryKb = Integer.parseInt(stored.group("memoryKb"));
        int iterations = Integer.parseInt(stored.group("iterations"));
        int parallelism = Integer.parseInt(stored.group("parallelism"));
        byte[] actual = derive(password, salt, memoryKb, iterations, parallelism, expected.length);

        // Constant time: the comparison must not reveal how many leading bytes matched.
        return MessageDigest.isEqual(expected, actual);
    }

    private static byte[] derive(String password, byte[] salt, int memoryKb, int iterations, int parallelism, int length) {
        Argon2BytesGenerator generator = new Argon2BytesGenerator();
        Argon2Parameters parameters = new Argon2Parameters.Builder(Argon2Parameters.ARGON2_id)
            .withVersion(Argon2Parameters.ARGON2_VERSION_13)
            .withMemoryAsKB(memoryKb)
            .withIterations(iterations)
            .withParallelism(parallelism)
            .withSalt(salt)
            .build();
        generator.init(parameters);

        byte[] output = new byte[length];
        String normalized = Normalizer.normalize(password, Normalizer.Form.NFC);
        byte[] passwordBytes = normalized.getBytes(StandardCharsets.UTF_8);
        generator.generateBytes(passwordBytes, output);
        return output;
    }
}
