package com.paco.drive.features.admin.model;

/**
 * What an account update changed that other features must follow: the root folder's name, the account's sessions.
 */
public record AccountUpdate(boolean displayNameChanged, boolean disabledNow) {
}
