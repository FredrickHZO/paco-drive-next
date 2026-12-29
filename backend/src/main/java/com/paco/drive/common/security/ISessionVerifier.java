package com.paco.drive.common.security;

/**
 * Checks a bearer token: implemented by the auth feature, so common never depends on it.
 */
public interface ISessionVerifier {

    /** The token's live session, or a {@code PacoException}: UNAUTHENTICATED, ACCESS_TOKEN_EXPIRED, SESSION_REVOKED. */
    VerifiedSession verify(String bearerToken);
}
