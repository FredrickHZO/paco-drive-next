package com.paco.drive.features.auth.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * Why a session is not live, as {@code SESSION_REVOKED} reports it in {@code details.cause}. Stored by constant name;
 * EXPIRED and INVALID_TOKEN are only answered, never stored (the end_cause check allows the other six).
 */
@Getter
@RequiredArgsConstructor
public enum SessionEndCauseEnum {

    LOGGED_OUT("loggedOut"),
    PASSWORD_CHANGED("passwordChanged"),
    PASSWORD_RESET("passwordReset"),
    ACCOUNT_DISABLED("accountDisabled"),
    ACCOUNT_DELETED("accountDeleted"),
    TOKEN_REUSED("tokenReused"),
    EXPIRED("expired"),
    INVALID_TOKEN("invalidToken");

    /** The value of details.cause, as the contract spells it. */
    private final String value;
}
