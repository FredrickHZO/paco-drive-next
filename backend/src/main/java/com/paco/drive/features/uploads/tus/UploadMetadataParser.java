package com.paco.drive.features.uploads.tus;

import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.CodingErrorAction;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;

/**
 * The tus Upload-Metadata header: comma-separated "key base64value" pairs. Protocol only: which keys are required, and
 * what their values must be, is decided by the uploads service.
 */
public final class UploadMetadataParser {

    private UploadMetadataParser() {}

    /**
     * Each key with its raw base64 value; a key without a value has an empty one, a repeated key keeps its last value
     * (contract). No header at all has no pairs.
     */
    public static Map<String, String> pairs(String header) {
        Map<String, String> pairs = new LinkedHashMap<>();
        if (header == null) {
            return pairs;
        }

        for (String pair : header.split(",")) {
            String trimmed = pair.strip();
            if (trimmed.isEmpty()) {
                continue;
            }

            int space = trimmed.indexOf(' ');
            if (space < 0) {
                pairs.put(trimmed, "");
                continue;
            }

            String key = trimmed.substring(0, space);
            String value = trimmed.substring(space + 1).strip();
            pairs.put(key, value);
        }

        return pairs;
    }

    /** The value as text; empty when it is not valid base64 or not valid UTF-8. */
    public static Optional<String> decode(String base64) {
        try {
            byte[] bytes = Base64.getDecoder().decode(base64);
            String text = StandardCharsets.UTF_8
                .newDecoder()
                .onMalformedInput(CodingErrorAction.REPORT)
                .onUnmappableCharacter(CodingErrorAction.REPORT)
                .decode(ByteBuffer.wrap(bytes))
                .toString();
            return Optional.of(text);
        } catch (IllegalArgumentException | CharacterCodingException invalid) {
            return Optional.empty();
        }
    }
}
