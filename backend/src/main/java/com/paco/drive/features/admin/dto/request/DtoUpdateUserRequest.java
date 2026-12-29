package com.paco.drive.features.admin.dto.request;

import com.paco.drive.common.validation.NodeName;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import lombok.Data;

/**
 * Body of {@code PATCH /admin/users/{userId}}: every field optional; a field left out, or sent as null, is not changed.
 */
@Data
public class DtoUpdateUserRequest {

    /** Also renames the account's root folder, so it follows the NodeName rules. */
    @NodeName(maxCharacters = 100)
    private String displayName;

    @Valid
    private DtoPermissionsRequest permissions;

    /** Below the current usage is allowed: the user keeps their files but cannot upload what does not fit. */
    @Min(0)
    private Long quotaBytes;

    /** Disabling ends every session of the account. */
    private Boolean disabled;
}
