package com.paco.drive.common.enums;

import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * The stable machine key of a broken validation rule: the contract's {@code FieldError.rule} enum.
 * Clients translate errors by {@code field} + {@code rule}, so the JSON values must match the contract exactly.
 */
@Getter
@RequiredArgsConstructor
public enum FieldRule {

    REQUIRED("required"),
    TYPE("type"),
    MINIMUM("minimum"),
    MAXIMUM("maximum"),
    MIN_LENGTH("minLength"),
    MAX_LENGTH("maxLength"),
    MIN_ITEMS("minItems"),
    MAX_ITEMS("maxItems"),
    MAX_BYTES("maxBytes"),
    PATTERN("pattern"),
    ENUM("enum"),
    RESERVED_NAME("reservedName"),
    FORBIDDEN_CHARACTER("forbiddenCharacter"),
    TRAILING_DOT_OR_SPACE("trailingDotOrSpace"),
    MUST_BE_FUTURE("mustBeFuture"),
    AT_LEAST_ONE_PERMISSION("atLeastOnePermission"),
    SAME_SPACE("sameSpace"),
    UNKNOWN_FIELD("unknownField"),
    INVALID_CURSOR("invalidCursor"),
    FORMAT("format"),
    HTTPS_REQUIRED("httpsRequired"),
    DUPLICATE_KEY("duplicateKey"),
    MIN_PROPERTIES("minProperties"),
    UNSUPPORTED("unsupported");

    /** The value written in JSON, as the contract spells it. */
    @JsonValue
    private final String value;
}
