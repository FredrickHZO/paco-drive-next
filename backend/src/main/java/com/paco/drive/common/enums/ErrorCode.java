package com.paco.drive.common.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * Every error code of the contract's catalog ({@code x-paco-codes}), named by its reason.
 * {@code PD-E-1006} is retired and never used. Kept in sync with the contract by hand: change both in the same change.
 */
@Getter
@RequiredArgsConstructor
public enum ErrorCode {

    // ── 0: general ──
    INTERNAL_ERROR("PD-E-0000", 500, "Unexpected error."),
    VALIDATION_FAILED("PD-E-0001", 400, "Invalid request."),
    NOT_FOUND("PD-E-0002", 404, "Not found."),
    RATE_LIMITED("PD-E-0003", 429, "Too many attempts; retry later."),
    PRECONDITION_FAILED("PD-E-0004", 412, "The node changed since it was read."),
    STORAGE_UNAVAILABLE("PD-E-0005", 503, "Storage unavailable; nothing new was stored."),
    UNSUPPORTED_MEDIA_TYPE("PD-E-0006", 415, "Content-Type must be application/json."),
    BATCH_FAILED("PD-E-0007", 422, "All operations failed."),
    MALFORMED_REQUEST("PD-E-0008", 400, "The request body is not valid JSON."),
    STORAGE_FULL("PD-E-0009", 507, "The server's disk is full; nothing new was stored."),

    // ── 1: auth ──
    UNAUTHENTICATED("PD-E-1000", 401, "Authentication required."),
    INVALID_CREDENTIALS("PD-E-1001", 401, "Wrong username or password."),
    ACCESS_TOKEN_EXPIRED("PD-E-1002", 401, "Access token expired."),
    SESSION_REVOKED("PD-E-1003", 401, "Session revoked; log in again."),
    SIGNED_URL_INVALID("PD-E-1004", 401, "Signed URL invalid or expired."),
    ACCOUNT_DISABLED("PD-E-1005", 403, "This account is disabled."),
    READ_PERMISSION_REQUIRED("PD-E-1007", 403, "This account cannot download files."),
    WRITE_PERMISSION_REQUIRED("PD-E-1008", 403, "This account cannot modify files."),
    ADMIN_REQUIRED("PD-E-1009", 403, "Admin only."),
    CURRENT_PASSWORD_INVALID("PD-E-1010", 403, "The current password is wrong."),

    // ── 2: accounts ──
    USERNAME_TAKEN("PD-E-2000", 409, "Username already in use."),
    ADMIN_IMMUTABLE("PD-E-2001", 409, "The admin account cannot be changed this way."),

    // ── 3: files ──
    NOT_A_FOLDER("PD-E-3000", 409, "Expected a folder."),
    NOT_A_FILE("PD-E-3001", 409, "This is a folder; use /archives."),
    ROOT_IMMUTABLE("PD-E-3002", 409, "A root folder cannot be renamed, moved or moved to the trash."),
    INVALID_MOVE("PD-E-3003", 409, "A folder cannot move into itself or its descendants."),
    CROSS_SPACE_MOVE("PD-E-3004", 409, "Nodes cannot move between spaces."),
    RANGE_NOT_SATISFIABLE("PD-E-3005", 416, "The range starts at or past the end of the file."),
    THUMBNAIL_UNAVAILABLE("PD-E-3006", 404, "No thumbnail available."),

    // ── 4: uploads ──
    QUOTA_EXCEEDED("PD-E-4000", 507, "Not enough space left."),
    FILE_TOO_LARGE("PD-E-4001", 413, "File too large."),
    UPLOAD_OFFSET_MISMATCH("PD-E-4002", 409, "Offset mismatch; resume from the server offset."),
    UPLOAD_GONE("PD-E-4003", 410, "Upload no longer available."),
    CHECKSUM_MISMATCH("PD-E-4004", 460, "Chunk checksum mismatch; nothing was stored."),
    TUS_VERSION_UNSUPPORTED("PD-E-4005", 412, "Unsupported Tus-Resumable version."),
    UPLOAD_METADATA_INVALID("PD-E-4006", 400, "Invalid upload metadata."),
    UPLOAD_CONTENT_MISMATCH("PD-E-4007", 409, "The file differs from its declared sha256; the upload was discarded."),

    // ── 6: links ──
    LINK_GONE("PD-E-6000", 410, "This link no longer works."),
    LINK_LOGIN_REQUIRED("PD-E-6001", 401, "Log in to open this link."),
    LINK_PASSWORD_REQUIRED("PD-E-6002", 401, "This link requires a password."),
    LINK_PASSWORD_INVALID("PD-E-6003", 401, "Wrong link password."),
    LINK_PASSWORD_NOT_SET("PD-E-6004", 409, "This link has no password."),

    // ── 7: archives ──
    ARCHIVE_NOT_READY("PD-E-7000", 409, "The archive is not ready yet."),
    ARCHIVE_FAILED("PD-E-7001", 409, "The archive failed; nothing to download."),
    ARCHIVE_STORAGE_FULL("PD-E-7002", 507, "Not enough temporary space to build the archive."),
    ARCHIVE_SOURCE_UNREADABLE("PD-E-7003", 500, "Some files could not be read; nothing was archived.");

    /** The catalog code, for example {@code PD-E-0002}. */
    private final String code;

    /** The HTTP status this code is always sent with. */
    private final int httpStatus;

    /** The English developer message used when the caller gives none. */
    private final String defaultMessage;
}
