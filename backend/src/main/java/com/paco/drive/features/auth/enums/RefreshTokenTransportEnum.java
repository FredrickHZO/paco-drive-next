package com.paco.drive.features.auth.enums;

import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * How a session's refresh token travels, fixed at login. Stored by constant name ({@code COOKIE}); the contract
 * spells it in lowercase.
 */
@Getter
@RequiredArgsConstructor
public enum RefreshTokenTransportEnum {

    COOKIE("cookie"),
    BODY("body");

    /** The value written in JSON, as the contract spells it. */
    @JsonValue
    private final String value;
}
