package com.paco.drive.common.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * Every success code of the contract's catalog ({@code x-paco-codes}), named by its reason.
 * Kept in sync with the contract by hand: change both in the same change.
 */
@Getter
@RequiredArgsConstructor
public enum SuccessCodeEnum {

    // ── 0: general ──
    OK("PD-S-0000", 200, "OK."),
    BATCH_COMPLETED("PD-S-0001", 200, "All operations succeeded."),
    BATCH_PARTIAL("PD-S-0002", 200, "Some operations succeeded and some failed."),

    // ── 1: auth ──
    LOGGED_IN("PD-S-1000", 200, "Logged in."),
    TOKENS_REFRESHED("PD-S-1001", 200, "New tokens issued."),
    LOGGED_OUT("PD-S-1002", 200, "Logged out."),
    PASSWORD_CHANGED("PD-S-1003", 200, "Password changed."),

    // ── 2: accounts ──
    USER_CREATED("PD-S-2000", 201, "Account created."),
    USER_UPDATED("PD-S-2001", 200, "Account updated."),
    USER_DELETED("PD-S-2002", 200, "Account and its data deleted."),
    USER_PASSWORD_RESET("PD-S-2003", 200, "Password set."),
    SETTINGS_UPDATED("PD-S-2004", 200, "Settings updated."),

    // ── 3: files ──
    FOLDER_CREATED("PD-S-3000", 201, "Folder created."),
    FOLDER_CREATED_RENAMED("PD-S-3001", 201, "Folder created; the name was taken, so a suffix was added."),
    NODE_UPDATED("PD-S-3002", 200, "Renamed or moved."),
    NODE_UPDATED_RENAMED("PD-S-3003", 200, "Renamed or moved; the name was taken, so a suffix was added."),
    NODE_TRASHED("PD-S-3004", 200, "Moved to the trash."),

    // ── 5: trash ──
    NODE_RESTORED("PD-S-5000", 200, "Restored."),
    NODE_RESTORED_RENAMED("PD-S-5001", 200, "Restored; the name was taken, so a suffix was added."),
    TRASH_ITEM_PURGED("PD-S-5002", 200, "Permanently deleted."),
    TRASH_EMPTIED("PD-S-5003", 200, "Trash emptied."),

    // ── 6: links ──
    LINK_CREATED("PD-S-6000", 201, "Link created."),
    LINK_REVOKED("PD-S-6001", 200, "Link revoked."),
    LINK_UNLOCKED("PD-S-6002", 200, "Password accepted."),

    // ── 7: archives ──
    ARCHIVE_REQUESTED("PD-S-7000", 202, "The archive is being prepared."),
    ARCHIVE_DELETED("PD-S-7001", 200, "Archive deleted.");

    /** The catalog code, for example {@code PD-S-0000}. */
    private final String code;

    /** The HTTP status this code is always sent with. */
    private final int httpStatus;

    /** The English developer message used when the caller gives none. */
    private final String defaultMessage;
}
