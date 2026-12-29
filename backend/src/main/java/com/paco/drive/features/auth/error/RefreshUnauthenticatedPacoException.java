package com.paco.drive.features.auth.error;

import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.error.PacoException;

/**
 * UNAUTHENTICATED on refresh or logout: no refresh token came through the session's transport. Revokes nothing.
 */
public class RefreshUnauthenticatedPacoException extends PacoException {

    public RefreshUnauthenticatedPacoException() {
        super(ErrorCode.UNAUTHENTICATED);
    }
}
