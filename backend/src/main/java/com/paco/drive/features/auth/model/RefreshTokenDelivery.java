package com.paco.drive.features.auth.model;

import lombok.Data;
import lombok.ToString;

/**
 * How a new refresh token reaches the client: in the response body or in a cookie, never both. The other field is null.
 */
@Data
public class RefreshTokenDelivery {

    /** Body sessions: the token for the response's refreshToken field. */
    @ToString.Exclude
    private String bodyToken;

    /** Cookie sessions: the Set-Cookie header carrying the token. */
    @ToString.Exclude
    private String setCookieHeader;
}
