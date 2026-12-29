package com.paco.drive.features.auth.error;

import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;

/**
 * INVALID_CREDENTIALS at login: unknown username or wrong password, never telling which. Counts toward the login limits.
 */
public class InvalidCredentialsPacoException extends PacoException {

    public InvalidCredentialsPacoException() {
        super(ErrorCodeEnum.INVALID_CREDENTIALS);
    }
}
