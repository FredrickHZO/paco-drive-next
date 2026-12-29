package com.paco.drive.common.id;

import jakarta.enterprise.context.ApplicationScoped;
import java.security.SecureRandom;
import java.util.regex.Pattern;

/**
 * IDs in the contract's format: a {@link PrefixEnum} plus 22 random base62 characters (about 131 bits). Unguessable,
 * never sequential, never reused. The format is defined here only: whoever checks an ID uses {@link #regexOf}.
 */
@ApplicationScoped
public class IdGenerator {

    private static final String ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    private static final String ALPHABET_REGEX = "[0-9A-Za-z]";
    private static final int RANDOM_CHARACTERS = 22;

    private static final SecureRandom RANDOM = new SecureRandom();

    public String newId(PrefixEnum prefix) {
        StringBuilder id = new StringBuilder(prefix.getValue());
        for (int i = 0; i < RANDOM_CHARACTERS; i++) {
            int index = RANDOM.nextInt(ALPHABET.length());
            id.append(ALPHABET.charAt(index));
        }
        return id.toString();
    }

    /** The regex of one ID of that kind, without anchors, to embed in a larger pattern. */
    public static String regexOf(PrefixEnum prefix) {
        String quotedPrefix = Pattern.quote(prefix.getValue());
        return quotedPrefix + ALPHABET_REGEX + "{" + RANDOM_CHARACTERS + "}";
    }
}
