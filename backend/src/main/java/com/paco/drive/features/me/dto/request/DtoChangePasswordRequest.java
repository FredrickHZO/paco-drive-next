package com.paco.drive.features.me.dto.request;

import com.paco.drive.common.validation.MaxCharacters;
import com.paco.drive.common.validation.MinCharacters;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.ToString;

/**
 * Body of {@code PUT /me/password}. Both passwords are NFC-normalised and never trimmed; neither ever reaches a log.
 */
@Data
public class DtoChangePasswordRequest {

    @NotNull
    @MaxCharacters(1024)
    @ToString.Exclude
    private String currentPassword;

    @NotNull
    @MinCharacters(8)
    @MaxCharacters(128)
    @ToString.Exclude
    private String newPassword;
}
