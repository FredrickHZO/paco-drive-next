package com.paco.drive.features.auth.dto.response;

import java.time.Instant;
import lombok.Data;

/**
 * The {@code data} of login and refresh (contract schema {@code Session}).
 */
@Data
public class DtoSessionResponse {

    private String accessToken;
    private Instant accessTokenExpiresAt;
}
