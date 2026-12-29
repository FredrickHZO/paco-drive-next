package com.paco.drive.common.security;

import lombok.Data;

/**
 * Who is calling: the live session of a verified bearer, its account, the device name given at login (may be null),
 * whether the account is the admin and whether it may change files, both read from the database on this request (never
 * trusted from the token).
 */
@Data
public class VerifiedSession {

    private String accountId;
    private String sessionId;
    private String deviceName;
    private boolean admin;
    private boolean canWrite;
}
