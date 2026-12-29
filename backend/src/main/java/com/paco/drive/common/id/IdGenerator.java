package com.paco.drive.common.id;

import jakarta.enterprise.context.ApplicationScoped;
import java.security.SecureRandom;

/**
 * IDs in the contract's format: a prefix per kind plus 22 random base62 characters (about 131 bits). Unguessable,
 * never sequential, never reused.
 */
@ApplicationScoped
public class IdGenerator {

    public static final String ACCOUNT = "u_";
    public static final String SPACE = "sp_";
    public static final String NODE = "n_";
    public static final String SESSION = "ses_";
    public static final String JOB_RUN = "job_";

    private static final String ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    private static final int RANDOM_CHARACTERS = 22;

    private static final SecureRandom RANDOM = new SecureRandom();

    public String newId(String prefix) {
        StringBuilder id = new StringBuilder(prefix);
        for (int i = 0; i < RANDOM_CHARACTERS; i++) {
            int index = RANDOM.nextInt(ALPHABET.length());
            id.append(ALPHABET.charAt(index));
        }
        return id.toString();
    }
}
