package com.paco.drive.features.auth.dto.response;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.paco.drive.features.me.dto.response.DtoAccountResponse;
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
    private DtoAccountResponse account;

    /** The Set-Cookie value, for the cookie transport only; the controller writes it as a header, never in the body. */
    @JsonIgnore
    private String refreshCookieHeader;
}
