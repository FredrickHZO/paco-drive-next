package com.paco.drive.common.naming;

import com.ibm.icu.lang.UCharacter;
import com.paco.drive.common.enums.FieldRuleEnum;
import java.nio.charset.StandardCharsets;
import java.text.Normalizer;
import java.util.Optional;
import java.util.regex.Pattern;

/**
 * The contract's NodeName rules, shared by everything that names a node: folders, uploads, renames, display names
 * (which name the root folder). A name is valid on Windows, macOS and Linux alike. Collisions: {@link NodeAutoRename}.
 */
public final class NodeNames {

    /** The contract's limit for a node name; a display name is shorter (100). */
    public static final int MAX_CHARACTERS = 255;

    /** The contract's limit for a node name in UTF-8 bytes. */
    public static final int MAX_BYTES = 255;

    private static final String FORBIDDEN_CHARACTERS = "<>:\"/\\|?*";
    private static final int LAST_C0_CONTROL = 0x1F;
    private static final int FIRST_C1_CONTROL = 0x7F;
    private static final int LAST_C1_CONTROL = 0x9F;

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

        if (utf8Bytes(normalizedName) > MAX_BYTES) {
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

    public static int utf8Bytes(String text) {
        return text.getBytes(StandardCharsets.UTF_8).length;
    }

    // The listed characters, C0 and C1 controls, and unpaired surrogates (not Unicode scalar values).
    private static boolean isForbidden(int codePoint) {
        boolean listed = FORBIDDEN_CHARACTERS.indexOf(codePoint) >= 0;
        boolean control = codePoint <= LAST_C0_CONTROL || (codePoint >= FIRST_C1_CONTROL && codePoint <= LAST_C1_CONTROL);
        boolean surrogate = codePoint >= Character.MIN_SURROGATE && codePoint <= Character.MAX_SURROGATE;
        return listed || control || surrogate;
    }
}
