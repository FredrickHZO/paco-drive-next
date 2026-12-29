package com.paco.drive.features.auth.model;

import com.paco.drive.features.auth.enums.RefreshTokenTransport;
import lombok.Data;
import lombok.ToString;

/**
 * The refresh token a request presented, and the transport it came through.
 */
@Data
public class PresentedRefreshToken {

    @ToString.Exclude
    private String token;

    private RefreshTokenTransport transport;
}
