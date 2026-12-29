package com.paco.drive.features.admin.model;

import lombok.Data;

/**
 * What an account update changed that other features must follow: the root folder's name, the account's sessions.
 */
@Data
public class AccountUpdate {

    private boolean displayNameChanged;
    private boolean disabledNow;
}
