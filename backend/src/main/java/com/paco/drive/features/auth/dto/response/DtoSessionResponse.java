package com.paco.drive.features.auth.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.Instant;
import lombok.Data;

/**
 * The {@code data} of login and refresh (contract schema {@code Session}).
 */
@Data
public class DtoSessionResponse {

    private String accessToken;
    private Instant accessTokenExpiresAt;

    /** Only for the {@code body} transport; absent, not null, for {@code cookie}. */
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String refreshToken;

    private Instant refreshTokenExpiresAt;
}
