package com.paco.drive.features.admin.dto.request;

import com.paco.drive.features.admin.validation.AtLeastOnePermission;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * The contract's {@code Permissions} in a request: both flags sent, at least one true. Shared by creating and
 * updating an account.
 */
@Data
@AtLeastOnePermission
public class DtoPermissionsRequest {

    @NotNull
    private Boolean read;

    @NotNull
    private Boolean write;
}
