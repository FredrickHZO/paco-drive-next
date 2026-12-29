package com.paco.drive.features.auth.error;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.features.auth.enums.SessionEndCause;

/**
 * SESSION_REVOKED with the contract's details.cause: the session is not live, or the refresh token cannot refresh it.
 */
public class SessionRevokedPacoException extends PacoException {

    public SessionRevokedPacoException(SessionEndCause cause) {
        super(ErrorCode.SESSION_REVOKED, details(cause));
    }

    private static ErrorEnvelope.Details details(SessionEndCause cause) {
        ErrorEnvelope.Details details = ErrorEnvelope.Details
            .builder()
            .cause(cause.getValue())
            .build();
        return details;
    }
}
