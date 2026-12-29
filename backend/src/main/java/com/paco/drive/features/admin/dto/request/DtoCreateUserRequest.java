package com.paco.drive.features.admin.dto.request;

import com.paco.drive.common.validation.MaxCharacters;
import com.paco.drive.common.validation.MinCharacters;
import com.paco.drive.common.validation.NodeName;
import com.paco.drive.features.admin.validation.AtLeastOnePermission;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Data;
import lombok.ToString;

/**
 * Body of {@code POST /admin/users}.
 */
@Data
public class DtoCreateUserRequest {

    /** Lowercase, 3 to 32 characters, not a Windows reserved name, not ending with a dot: every violation is pattern. */
    @NotNull
    @Pattern(regexp = "^(?!(?:con|prn|aux|nul|com[0-9¹²³]|lpt[0-9¹²³])(?:\\..*)?$)[a-z0-9._-]{2,31}[a-z0-9_-]$")
    private String username;

    /** Defaults to the username. It also names the root folder, so it follows the NodeName rules. */
    @NodeName(maxCharacters = 100)
    private String displayName;

    @NotNull
    @MinCharacters(8)
    @MaxCharacters(128)
    @ToString.Exclude
    private String password;

    @NotNull
    @Valid
    private Permissions permissions;

    @NotNull
    @Min(0)
    private Long quotaBytes;

    /**
     * The contract's {@code Permissions}: both flags sent, at least one true.
     */
    @Data
    @AtLeastOnePermission
    public static class Permissions {

        @NotNull
        private Boolean read;

        @NotNull
        private Boolean write;
    }
}
