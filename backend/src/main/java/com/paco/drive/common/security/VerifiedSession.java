package com.paco.drive.common.security;

/**
 * Who is calling: the live session of a verified bearer, and its account.
 */
public record VerifiedSession(String accountId, String sessionId) {
}
