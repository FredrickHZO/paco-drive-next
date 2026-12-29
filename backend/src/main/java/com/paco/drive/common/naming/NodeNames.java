package com.paco.drive.common.naming;

import com.ibm.icu.lang.UCharacter;
import com.ibm.icu.text.BreakIterator;
import com.paco.drive.common.enums.FieldRuleEnum;
import java.nio.charset.StandardCharsets;
import java.text.Normalizer;
import java.util.Optional;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * The contract's NodeName rules, shared by everything that names a node: folders, uploads, renames, display names
 * (which name the root folder). A name is valid on Windows, macOS and Linux alike.
 */
public final class NodeNames {

    /** The contract's limit for a node name; a display name is shorter (100). */
    public static final int MAX_CHARACTERS = 255;

    private static final int MAX_BYTES = 255;
    private static final String FORBIDDEN_CHARACTERS = "<>:\"/\\|?*";
    private static final int LAST_C0_CONTROL = 0x1F;
    private static final int FIRST_C1_CONTROL = 0x7F;
    private static final int LAST_C1_CONTROL = 0x9F;

    /** A name ending in an auto-rename suffix: " (n)", n from 1 to 999999999 without leading zeros (contract). */
    private static final Pattern NUMBERED = Pattern.compile("^(.*) \\(([1-9][0-9]{0,8})\\)$", Pattern.DOTALL);

    private static final Pattern TRAILING_DOTS_AND_SPACES = Pattern.compile("[. ]+$");

    /** Windows reserved device names, in any case, with or without an extension (con.txt, CON .txt). */
    private static final Pattern RESERVED = Pattern.compile(
        "^(?:[Cc][Oo][Nn]|[Pp][Rr][Nn]|[Aa][Uu][Xx]|[Nn][Uu][Ll]|[Cc][Oo][Mm][0-9¹²³]|[Ll][Pp][Tt][0-9¹²³])(?: *\\..*)?$",
        Pattern.DOTALL);

    private NodeNames() {}

    /** Names are validated and stored in NFC (contract). */
    public static String normalize(String name) {
        return Normalizer.normalize(name, Normalizer.Form.NFC);
    }

    /**
     * The first rule a normalised name breaks, in the contract's order: minLength, maxLength, maxBytes,
     * forbiddenCharacter, trailingDotOrSpace, reservedName. Empty when the name is valid.
     */
    public static Optional<FieldRuleEnum> ruleBrokenBy(String normalizedName, int maxCharacters) {
        long characters = normalizedName.codePoints().count();
        if (characters < 1) {
            return Optional.of(FieldRuleEnum.MIN_LENGTH);
        }

        if (characters > maxCharacters) {
            return Optional.of(FieldRuleEnum.MAX_LENGTH);
        }

        if (normalizedName.getBytes(StandardCharsets.UTF_8).length > MAX_BYTES) {
            return Optional.of(FieldRuleEnum.MAX_BYTES);
        }

        if (normalizedName.codePoints().anyMatch(NodeNames::isForbidden)) {
            return Optional.of(FieldRuleEnum.FORBIDDEN_CHARACTER);
        }

        if (normalizedName.endsWith(" ") || normalizedName.endsWith(".")) {
            return Optional.of(FieldRuleEnum.TRAILING_DOT_OR_SPACE);
        }

        if (RESERVED.matcher(normalizedName).matches()) {
            return Optional.of(FieldRuleEnum.RESERVED_NAME);
        }

        return Optional.empty();
    }

    /**
     * What two names are compared by: NFC(full case fold(NFC(name))), so É and é, Straße and STRASSE collide, as on the
     * case-insensitive file systems of Windows and macOS. Locale-independent.
     */
    public static String collisionKey(String name) {
        String normalized = normalize(name);
        String folded = UCharacter.foldCase(normalized, true);
        return normalize(folded);
    }

    // The listed characters, C0 and C1 controls, and unpaired surrogates (not Unicode scalar values).
    private static boolean isForbidden(int codePoint) {
        boolean listed = FORBIDDEN_CHARACTERS.indexOf(codePoint) >= 0;
        boolean control = codePoint <= LAST_C0_CONTROL || (codePoint >= FIRST_C1_CONTROL && codePoint <= LAST_C1_CONTROL);
        boolean surrogate = codePoint >= Character.MIN_SURROGATE && codePoint <= Character.MAX_SURROGATE;
        return listed || control || surrogate;
    }

    /**
     * The name a new folder gets among siblings whose collision keys are taken (contract, auto-rename): the requested
     * name when it is free, else "name (n)" with the lowest free n above the requested name's own " (n)" suffix (0
     * when it has none). When the suffix would push the name past 255 bytes, the base is cut at a grapheme-cluster
     * boundary and stripped of trailing dots and spaces first.
     */
    // shortcut: folders only, which have no extension; uploads add the extension rule (the counter before it).
    public static String freeFolderName(String requested, Set<String> takenKeys) {
        String requestedKey = collisionKey(requested);
        if (!takenKeys.contains(requestedKey)) {
            return requested;
        }

        String base = requested;
        long counter = 0;
        Matcher numbered = NUMBERED.matcher(requested);
        if (numbered.matches()) {
            base = numbered.group(1);
            counter = Long.parseLong(numbered.group(2));
        }

        while (true) {
            counter++;
            String suffix = " (" + counter + ")";
            String candidate = fitBase(base, suffix) + suffix;
            String candidateKey = collisionKey(candidate);
            if (!takenKeys.contains(candidateKey)) {
                return candidate;
            }
        }
    }

    // The base, cut so that base + suffix fit in MAX_BYTES; cut at a grapheme boundary, then trailing dots and spaces go.
    private static String fitBase(String base, String suffix) {
        int maxBaseBytes = MAX_BYTES - utf8Bytes(suffix);
        if (utf8Bytes(base) <= maxBaseBytes) {
            return base;
        }

        BreakIterator graphemes = BreakIterator.getCharacterInstance();
        graphemes.setText(base);
        int cut = 0;
        int next = graphemes.next();
        while (next != BreakIterator.DONE && utf8Bytes(base.substring(0, next)) <= maxBaseBytes) {
            cut = next;
            next = graphemes.next();
        }

        String shortened = base.substring(0, cut);
        return TRAILING_DOTS_AND_SPACES.matcher(shortened).replaceAll("");
    }

    private static int utf8Bytes(String text) {
        return text.getBytes(StandardCharsets.UTF_8).length;
    }
}
