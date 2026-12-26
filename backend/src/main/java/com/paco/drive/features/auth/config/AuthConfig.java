package com.paco.drive.features.auth.config;

import jakarta.enterprise.context.ApplicationScoped;
import lombok.Getter;
import org.eclipse.microprofile.config.inject.ConfigProperty;

/**
 * Secrets of the auth feature. Production: environment variables only.
 */
@Getter
@ApplicationScoped
public class AuthConfig {

    /** HMAC-SHA256 key of the access tokens: base64 of 32 random bytes. */
    @ConfigProperty(name = "paco.auth.access-token-key")
    String accessTokenKey;
}
