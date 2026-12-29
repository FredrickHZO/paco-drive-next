package com.paco.drive.features.auth.dto.request;

import com.paco.drive.common.validation.MaxCharacters;
import com.paco.drive.features.auth.enums.RefreshTokenTransportEnum;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Data;
import lombok.ToString;

/**
 * Body of {@code POST /auth/login}.
 */
@Data
public class DtoLoginRequest {

    @NotNull
    @MaxCharacters(1024)
    private String username;

    @NotNull
    @MaxCharacters(1024)
    @ToString.Exclude
    private String password;

    /** {@code cookie} for the web app, {@code body} for native apps; fixed for the life of the session. */
    @NotNull
    private RefreshTokenTransportEnum refreshTokenTransport;

    /** Optional label of the session in the logs, for example "Pixel 9". */
    @MaxCharacters(100)
    @Pattern(regexp = "^[^\\x00-\\x1F\\x7F-\\x9F]*$", message = "must not contain control characters")
    private String deviceName;
}
