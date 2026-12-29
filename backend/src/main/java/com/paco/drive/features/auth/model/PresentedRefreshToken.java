package com.paco.drive.features.auth.model;

import com.paco.drive.features.auth.enums.RefreshTokenTransport;

/**
 * The refresh token a request presented, and the transport it came through.
 */
public record PresentedRefreshToken(String token, RefreshTokenTransport transport) {
}
