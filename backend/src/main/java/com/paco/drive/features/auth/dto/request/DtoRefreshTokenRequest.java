package com.paco.drive.features.auth.dto.request;

import com.paco.drive.common.validation.MaxCharacters;
import lombok.Data;
import lombok.ToString;

/**
 * Body of {@code POST /auth/refresh} and {@code POST /auth/logout}: optional, used only by body sessions.
 */
@Data
public class DtoRefreshTokenRequest {

    /** Native clients only: the refresh token received at login or at the last refresh. */
    @MaxCharacters(512)
    @ToString.Exclude
    private String refreshToken;
}
