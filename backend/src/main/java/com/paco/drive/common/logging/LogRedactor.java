package com.paco.drive.common.logging;

import java.util.regex.Pattern;

/**
 * Makes a request's path and query safe and short before it is logged: link tokens in paths and the {@code access}
 * and {@code sig} query parameters are secrets; a {@code cursor} is long and says nothing; and no URL may grow a log
 * line past a fixed length, since anyone can send one before any check runs.
 */
public final class LogRedactor {

    /** A link token segment: keep its first 4 characters. */
    private static final Pattern LINK_TOKEN = Pattern.compile("(/public/links/[^/?]{4})[^/?]*");

    /** The value of an {@code access} or {@code sig} query parameter. */
    private static final Pattern SECRET_PARAMETER = Pattern.compile("([?&](?:access|sig)=)[^&]*");

    /** The value of a {@code cursor} query parameter: keep its first 8 characters. */
    private static final Pattern CURSOR_PARAMETER = Pattern.compile("([?&]cursor=[^&]{8})[^&]+");

    private static final int MAX_LENGTH = 512;

    private LogRedactor() {}

    public static String redactPath(String pathAndQuery) {
        if (pathAndQuery == null) {
            return null;
        }

        String withoutLinkTokens = LINK_TOKEN.matcher(pathAndQuery).replaceAll("$1***");
        String withoutSecrets = SECRET_PARAMETER.matcher(withoutLinkTokens).replaceAll("$1***");
        String shortCursors = CURSOR_PARAMETER.matcher(withoutSecrets).replaceAll("$1...");
        if (shortCursors.length() <= MAX_LENGTH) {
            return shortCursors;
        }

        int cut = shortCursors.length() - MAX_LENGTH;
        return shortCursors.substring(0, MAX_LENGTH) + "...(+" + cut + ")";
    }
}
