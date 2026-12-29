package com.paco.drive.features.auth.error;

import com.paco.drive.features.auth.enums.SessionEndCauseEnum;

/**
 * A rotated refresh token presented after its grace: the token was stolen, so the session has just been ended. The
 * refresh must commit that end even though it answers with this error.
 */
public class TokenReusedPacoException extends SessionRevokedPacoException {

    public TokenReusedPacoException() {
        super(SessionEndCauseEnum.TOKEN_REUSED);
    }
}
