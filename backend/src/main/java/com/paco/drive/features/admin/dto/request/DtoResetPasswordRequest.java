package com.paco.drive.features.admin.dto.request;

import com.paco.drive.common.validation.MaxCharacters;
import com.paco.drive.common.validation.MinCharacters;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.ToString;

/**
 * Body of {@code PUT /admin/users/{userId}/password}.
 */
@Data
public class DtoResetPasswordRequest {

    @NotNull
    @MinCharacters(8)
    @MaxCharacters(128)
    @ToString.Exclude
    private String newPassword;
}
