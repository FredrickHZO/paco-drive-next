package com.paco.drive.common.security;

/**
 * Who is calling: the live session of a verified bearer, its account, and the device name given at login (may be null).
 */
public record VerifiedSession(String accountId, String sessionId, String deviceName) {
}
