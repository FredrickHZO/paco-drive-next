package com.paco.drive.common.logging;

import java.util.regex.Pattern;

/**
 * Removes secrets from text before it is logged: link tokens in paths and the {@code access} and {@code sig}
 * query parameters.
 */
public final class LogRedactor {

    /** A link token segment: keep its first 4 characters. */
    private static final Pattern LINK_TOKEN = Pattern.compile("(/public/links/[^/?]{4})[^/?]*");

    /** The value of an {@code access} or {@code sig} query parameter. */
    private static final Pattern SECRET_PARAMETER = Pattern.compile("([?&](?:access|sig)=)[^&]*");

    private LogRedactor() {
    }

    public static String redactPath(String pathAndQuery) {
        if (pathAndQuery == null) {
            return null;
        }
        String redacted = LINK_TOKEN.matcher(pathAndQuery).replaceAll("$1***");
        return SECRET_PARAMETER.matcher(redacted).replaceAll("$1***");
    }
}
