package com.paco.drive.common.naming;

import com.ibm.icu.text.BreakIterator;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Auto-rename (contract): the name a node gets when the requested one is taken among its siblings. "Foto.jpg" becomes
 * "Foto (1).jpg", then "Foto (2).jpg"; folders and names starting with a dot have no extension ("Vacanze (1)",
 * ".env (1)").
 */
public final class NodeAutoRename {

    /** A name ending in an auto-rename counter: " (n)", n from 1 to 999999999 without leading zeros (contract). */
    private static final Pattern NUMBERED = Pattern.compile("^(.*) \\(([1-9][0-9]{0,8})\\)$", Pattern.DOTALL);

    private static final Pattern TRAILING_DOTS_AND_SPACES = Pattern.compile("[. ]+$");

    private NodeAutoRename() {}

    /**
     * The requested name when its collision key is free; otherwise the first free numbered name, counting on from the
     * requested name's own counter ("Foto (1).jpg" tries "Foto (2).jpg" first).
     */
    public static String freeName(String requested, boolean folder, Set<String> takenKeys) {
        String requestedKey = NodeNames.collisionKey(requested);
        if (!takenKeys.contains(requestedKey)) {
            return requested;
        }

        String extension = extensionOf(requested, folder);
        String stem = requested.substring(0, requested.length() - extension.length());
        String base = baseOf(stem);
        long counter = counterOf(stem);
        while (true) {
            counter++;
            String candidate = numberedName(base, extension, counter);
            String candidateKey = NodeNames.collisionKey(candidate);
            if (!takenKeys.contains(candidateKey)) {
                return candidate;
            }
        }
    }

    // From the last dot, for files only; a name starting with a dot has no extension.
    private static String extensionOf(String name, boolean folder) {
        int lastDot = name.lastIndexOf('.');
        if (folder || lastDot <= 0) {
            return "";
        }

        return name.substring(lastDot);
    }

    // The name without its counter: "Foto (1)" -> "Foto".
    private static String baseOf(String stem) {
        Matcher numbered = NUMBERED.matcher(stem);
        if (!numbered.matches()) {
            return stem;
        }

        return numbered.group(1);
    }

    // The name's own counter: "Foto (1)" -> 1, "Foto" -> 0.
    private static long counterOf(String stem) {
        Matcher numbered = NUMBERED.matcher(stem);
        if (!numbered.matches()) {
            return 0;
        }

        return Long.parseLong(numbered.group(2));
    }

    // "base (n).ext", the base shortened to stay within 255 bytes; with no room left for it, the extension counts as base.
    private static String numberedName(String base, String extension, long counter) {
        String suffix = " (" + counter + ")";
        String shortBase = shortenToFit(base, suffix + extension);
        if (shortBase.isEmpty()) {
            String shortName = shortenToFit(base + extension, suffix);
            return shortName + suffix;
        }

        return shortBase + suffix + extension;
    }

    // The longest start of text that leaves room for tail, cut between grapheme clusters, without trailing dots and spaces.
    private static String shortenToFit(String text, String tail) {
        int maxBytes = NodeNames.MAX_BYTES - NodeNames.utf8Bytes(tail);
        if (NodeNames.utf8Bytes(text) <= maxBytes) {
            return text;
        }

        BreakIterator graphemes = BreakIterator.getCharacterInstance();
        graphemes.setText(text);
        int cut = 0;
        int bytes = 0;
        for (int next = graphemes.next(); next != BreakIterator.DONE; next = graphemes.next()) {
            String grapheme = text.substring(cut, next);
            bytes += NodeNames.utf8Bytes(grapheme);
            if (bytes > maxBytes) {
                break;
            }

            cut = next;
        }

        String shortened = text.substring(0, cut);
        return TRAILING_DOTS_AND_SPACES.matcher(shortened).replaceAll("");
    }
}
