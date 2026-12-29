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
 * Upload-Metadata key (all their errors at once).
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class UploadsRequestService {

    private static final String METADATA_FIELD = "header.Upload-Metadata.";
    private static final String FILENAME = "filename";
    private static final String PARENT_ID = "parentId";
    private static final String FILETYPE = "filetype";
    private static final String LAST_MODIFIED = "lastModified";
    private static final String SHA256 = "sha256";

    /** The last millisecond of year 9999 (contract). */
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
        List<FieldError> errors = new ArrayList<>();
        String header = metadata;
        if (header == null) {
            header = "";
        }

        Map<String, String> pairs = UploadMetadataParser.pairs(header);

        Optional<String> filename = filenameOf(pairs, errors);

        Optional<String> parentId = requiredValue(pairs, PARENT_ID, errors);
        Optional<String> filetype = optionalValue(pairs, FILETYPE, errors);
        Optional<Long> lastModified = lastModifiedOf(pairs, errors);
        Optional<String> sha256 = optionalValue(pairs, SHA256, errors);
        if (sha256.isPresent() && !SHA256_HEX.matcher(sha256.get()).matches()) {
            errors.add(new FieldError(METADATA_FIELD + SHA256, "64 hex digits", FieldRuleEnum.FORMAT));
        }

        if (!errors.isEmpty()) {
            throw new PacoException(ErrorCodeEnum.UPLOAD_METADATA_INVALID, errors);
        }

        String bareType = bareTypeOf(filetype);
        String sha256Lowercase = null;
        if (sha256.isPresent()) {
            sha256Lowercase = sha256.get().toLowerCase(Locale.ROOT);
        }

        UploadRequest request = uploadsMapper.toUploadRequest(uploadLength, metadata, filename.get(), parentId.get(), bareType, lastModified.orElse(null), sha256Lowercase);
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

    // NFC, and a valid NodeName: the same rules as a folder's name.
    private static Optional<String> filenameOf(Map<String, String> pairs, List<FieldError> errors) {
        Optional<String> filename = requiredValue(pairs, FILENAME, errors);
        if (filename.isEmpty()) {
            return Optional.empty();
        }

        String normalized = NodeNames.normalize(filename.get());
        Optional<FieldRuleEnum> broken = NodeNames.ruleBrokenBy(normalized, NodeNames.MAX_CHARACTERS);
        if (broken.isPresent()) {
            errors.add(new FieldError(METADATA_FIELD + FILENAME, "invalid name", broken.get()));
            return Optional.empty();
        }

        return Optional.of(normalized);
    }

    // Absent or empty: required. Present but not base64 UTF-8: format.
    private static Optional<String> requiredValue(Map<String, String> pairs, String key, List<FieldError> errors) {
        if (!pairs.containsKey(key)) {
            errors.add(new FieldError(METADATA_FIELD + key, "required", FieldRuleEnum.REQUIRED));
            return Optional.empty();
        }

        Optional<String> value = optionalValue(pairs, key, errors);
        if (value.isPresent() && value.get().isEmpty()) {
            errors.add(new FieldError(METADATA_FIELD + key, "required", FieldRuleEnum.REQUIRED));
            return Optional.empty();
        }

        return value;
    }

    // Absent: empty. Present but not base64 UTF-8: a format error, and empty.
    private static Optional<String> optionalValue(Map<String, String> pairs, String key, List<FieldError> errors) {
        if (!pairs.containsKey(key)) {
            return Optional.empty();
        }

        Optional<String> decoded = UploadMetadataParser.decode(pairs.get(key));
        if (decoded.isEmpty()) {
            errors.add(new FieldError(METADATA_FIELD + key, "not base64 UTF-8", FieldRuleEnum.FORMAT));
        }

        return decoded;
    }

    private static Optional<Long> lastModifiedOf(Map<String, String> pairs, List<FieldError> errors) {
        Optional<String> text = optionalValue(pairs, LAST_MODIFIED, errors);
        if (text.isEmpty()) {
            return Optional.empty();
        }

        // Digits only, and no more of them than the maximum has, so the number fits in a long.
        if (!DIGITS.matcher(text.get()).matches() || text.get().length() > MAX_LAST_MODIFIED_DIGITS) {
            errors.add(new FieldError(METADATA_FIELD + LAST_MODIFIED, "Unix milliseconds", FieldRuleEnum.FORMAT));
            return Optional.empty();
        }

        long lastModified = Long.parseLong(text.get());
        if (lastModified > MAX_LAST_MODIFIED) {
            errors.add(new FieldError(METADATA_FIELD + LAST_MODIFIED, "Unix milliseconds", FieldRuleEnum.FORMAT));
            return Optional.empty();
        }

        return Optional.of(lastModified);
    }

    // Lowercased, without parameters, kept only when it is a bare type/subtype; otherwise sniffed on finishing (contract).
    private static String bareTypeOf(Optional<String> filetype) {
        if (filetype.isEmpty()) {
            return null;
        }

        String withoutParameters = filetype.get();
        int parameters = withoutParameters.indexOf(';');
        if (parameters >= 0) {
            withoutParameters = withoutParameters.substring(0, parameters);
        }

        String bareType = withoutParameters.strip().toLowerCase(Locale.ROOT);
        if (!BARE_TYPE.matcher(bareType).matches()) {
            return null;
        }

        return bareType;
    }
}
