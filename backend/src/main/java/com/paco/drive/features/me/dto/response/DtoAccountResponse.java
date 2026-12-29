package com.paco.drive.features.me.dto.response;

import com.paco.drive.features.admin.enums.AccountRoleEnum;
import lombok.Data;

/**
 * The logged-in account, as it sees itself (contract schema {@code Account}).
 */
@Data
public class DtoAccountResponse {

    private String id;
    private String username;
    private String displayName;
    private AccountRoleEnum role;
    private Permissions permissions;

    /** Null means unlimited (admin only): written as null, never left out. */
    private Long quotaBytes;

    private long usedBytes;
    private String spaceId;

    /**
     * The contract's {@code Permissions}.
     */
    @Data
    public static class Permissions {

        private boolean read;
        private boolean write;
    }
}
