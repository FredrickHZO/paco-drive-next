package com.paco.drive.features.me.error;

import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;

/**
 * CURRENT_PASSWORD_INVALID on PUT /me/password. Named so the facade can count it toward the account's limit.
 */
public class CurrentPasswordInvalidPacoException extends PacoException {

    public CurrentPasswordInvalidPacoException() {
        super(ErrorCodeEnum.CURRENT_PASSWORD_INVALID);
    }
}
