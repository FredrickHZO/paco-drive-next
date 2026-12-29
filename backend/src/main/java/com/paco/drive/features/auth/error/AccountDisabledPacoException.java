package com.paco.drive.features.auth.error;

import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.error.PacoException;

/**
 * ACCOUNT_DISABLED at login, only after the password matched. Counts toward the login limits.
 */
public class AccountDisabledPacoException extends PacoException {

    public AccountDisabledPacoException() {
        super(ErrorCode.ACCOUNT_DISABLED);
    }
}
