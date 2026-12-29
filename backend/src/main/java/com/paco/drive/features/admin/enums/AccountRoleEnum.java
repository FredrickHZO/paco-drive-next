package com.paco.drive.features.admin.enums;

import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * Role of an account. Stored by constant name ({@code ADMIN}); the contract spells it in lowercase.
 */
@Getter
@RequiredArgsConstructor
public enum AccountRoleEnum {

    ADMIN("admin"),
    USER("user");

    /** The value written in JSON, as the contract spells it. */
    @JsonValue
    private final String value;
}
