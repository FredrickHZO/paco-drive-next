package com.paco.drive.common.error;

import com.paco.drive.common.enums.ErrorCodeEnum;

/**
 * UNAUTHENTICATED: no credentials, a malformed access token, or no refresh token through the session's transport.
 * Named so refresh and logout can tell it apart (a 401 there clears the cookie; logout answers LOGGED_OUT anyway).
 */
public class UnauthenticatedPacoException extends PacoException {

    public UnauthenticatedPacoException() {
        super(ErrorCodeEnum.UNAUTHENTICATED);
    }
}
