package com.paco.drive.common.security;

/**
 * Who is calling: the live session of a verified bearer, its account, the device name given at login (may be null),
 * and whether the account is the admin, read from the database on this request (never trusted from the token).
 */
public record VerifiedSession(String accountId, String sessionId, String deviceName, boolean admin) {
}
