package com.paco.drive.features.uploads.service;

import com.paco.drive.common.api.FieldError;
import com.paco.drive.common.api.HeaderNames;
import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.enums.FieldRuleEnum;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.naming.NodeNames;
import com.paco.drive.features.uploads.mapper.UploadsMapper;
import com.paco.drive.features.uploads.model.UploadRequest;
import com.paco.drive.features.uploads.tus.UploadMetadataParser;
import jakarta.enterprise.context.ApplicationScoped;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;

/**
 * Reads the headers of a tus POST /uploads, in the contract's order: Upload-Concat, Upload-Length, then every
 * Upload-Metadata key, whose errors are all reported at once. Each key has one reader that returns the value ready to
 * store, or null after recording what is wrong with it.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class UploadsRequestService {

    // The keys of Upload-Metadata ("filename cGhvdG8uanBn,parentId bl9mOQ=="): labels, not values.
    private static final String METADATA_FIELD = "header.Upload-Metadata.";
    private static final String FILENAME_KEY = "filename";
    private static final String PARENT_ID_KEY = "parentId";
    private static final String FILETYPE_KEY = "filetype";
    private static final String LAST_MODIFIED_KEY = "lastModified";
    private static final String SHA256_KEY = "sha256";

    /** The last millisecond of year 9999 (contract), and how many digits it has. */
    private static final long MAX_LAST_MODIFIED = 253402300799999L;
    private static final int MAX_LAST_MODIFIED_DIGITS = 15;

    private static final Pattern BARE_TYPE = Pattern.compile("^[a-z0-9!#$&^_.+-]+/[a-z0-9!#$&^_.+-]+$");
    private static final Pattern SHA256_HEX = Pattern.compile("^[0-9a-fA-F]{64}$");
    private static final Pattern DIGITS = Pattern.compile("^[0-9]+$");

    private final UploadsMapper uploadsMapper;

    public UploadRequest read(String concat, String deferLength, String length, String metadata) {
        if (concat != null) {
            throw PacoException.invalidField("header." + HeaderNames.UPLOAD_CONCAT, FieldRuleEnum.UNSUPPORTED, "not supported");
        }

        long uploadLength = lengthOf(deferLength, length);
        Map<String, String> pairs = UploadMetadataParser.pairs(metadata);
        List<FieldError> errors = new ArrayList<>();
        String filename = filenameOf(pairs, errors);
        String parentId = requiredText(pairs, PARENT_ID_KEY, errors);
        String filetype = filetypeOf(pairs, errors);
        Long lastModified = lastModifiedOf(pairs, errors);
        String sha256 = sha256Of(pairs, errors);
        if (!errors.isEmpty()) {
            throw new PacoException(ErrorCodeEnum.UPLOAD_METADATA_INVALID, errors);
        }

        UploadRequest request = uploadsMapper.toUploadRequest(uploadLength, metadata, filename, parentId, filetype, lastModified, sha256);
        return request;
    }

    // Upload-Defer-Length is not supported: the length must be known (contract: rule required on Upload-Length).
    private static long lengthOf(String deferLength, String length) {
        String field = "header." + HeaderNames.UPLOAD_LENGTH;
        if (deferLength != null || length == null) {
            throw PacoException.invalidField(field, FieldRuleEnum.REQUIRED, "required");
        }

        if (!DIGITS.matcher(length).matches()) {
            throw PacoException.invalidField(field, FieldRuleEnum.TYPE, "a non-negative integer");
        }

        try {
            return Long.parseLong(length);
        } catch (NumberFormatException tooLarge) {
            throw PacoException.invalidField(field, FieldRuleEnum.MAXIMUM, "too large");
        }
    }

    // Required, in NFC, and a valid NodeName: the same rules as a folder's name.
    private static String filenameOf(Map<String, String> pairs, List<FieldError> errors) {
        String filename = requiredText(pairs, FILENAME_KEY, errors);
        if (filename == null) {
            return null;
        }

        String normalized = NodeNames.normalize(filename);
        Optional<FieldRuleEnum> broken = NodeNames.ruleBrokenBy(normalized, NodeNames.MAX_CHARACTERS);
        if (broken.isPresent()) {
            errors.add(new FieldError(METADATA_FIELD + FILENAME_KEY, "invalid name", broken.get()));
            return null;
        }

        return normalized;
    }

    // Lowercased and without parameters; a value that is not a bare type/subtype is dropped, not refused: the type is
    // then sniffed on finishing (contract).
    private static String filetypeOf(Map<String, String> pairs, List<FieldError> errors) {
        String filetype = optionalText(pairs, FILETYPE_KEY, errors);
        if (filetype == null) {
            return null;
        }

        int parameters = filetype.indexOf(';');
        if (parameters >= 0) {
            filetype = filetype.substring(0, parameters);
        }

        String bareType = filetype.strip().toLowerCase(Locale.ROOT);
        if (!BARE_TYPE.matcher(bareType).matches()) {
            return null;
        }

        return bareType;
    }

    // Unix milliseconds, 0 to the end of year 9999. The digit count is checked first, so the number fits in a long.
    private static Long lastModifiedOf(Map<String, String> pairs, List<FieldError> errors) {
        String text = optionalText(pairs, LAST_MODIFIED_KEY, errors);
        if (text == null) {
            return null;
        }

        boolean valid = DIGITS.matcher(text).matches() && text.length() <= MAX_LAST_MODIFIED_DIGITS && Long.parseLong(text) <= MAX_LAST_MODIFIED;
        if (!valid) {
            errors.add(new FieldError(METADATA_FIELD + LAST_MODIFIED_KEY, "Unix milliseconds", FieldRuleEnum.FORMAT));
            return null;
        }

        return Long.parseLong(text);
    }

    // 64 hex digits in any case, stored lowercase.
    private static String sha256Of(Map<String, String> pairs, List<FieldError> errors) {
        String sha256 = optionalText(pairs, SHA256_KEY, errors);
        if (sha256 == null) {
            return null;
        }

        if (!SHA256_HEX.matcher(sha256).matches()) {
            errors.add(new FieldError(METADATA_FIELD + SHA256_KEY, "64 hex digits", FieldRuleEnum.FORMAT));
            return null;
        }

        return sha256.toLowerCase(Locale.ROOT);
    }

    // Absent or empty: required. Present but not base64 UTF-8: format.
    private static String requiredText(Map<String, String> pairs, String key, List<FieldError> errors) {
        if (!pairs.containsKey(key)) {
            errors.add(new FieldError(METADATA_FIELD + key, "required", FieldRuleEnum.REQUIRED));
            return null;
        }

        String text = optionalText(pairs, key, errors);
        if (text != null && text.isEmpty()) {
            errors.add(new FieldError(METADATA_FIELD + key, "required", FieldRuleEnum.REQUIRED));
            return null;
        }

        return text;
    }

    // Absent: null. Present but not base64 UTF-8: a format error, and null.
    private static String optionalText(Map<String, String> pairs, String key, List<FieldError> errors) {
        if (!pairs.containsKey(key)) {
            return null;
        }

        Optional<String> decoded = UploadMetadataParser.decode(pairs.get(key));
        if (decoded.isEmpty()) {
            errors.add(new FieldError(METADATA_FIELD + key, "not base64 UTF-8", FieldRuleEnum.FORMAT));
            return null;
        }

        return decoded.get();
    }
}
