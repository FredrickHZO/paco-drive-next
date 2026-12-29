package com.paco.drive.features.auth.config;

import jakarta.enterprise.context.ApplicationScoped;
import lombok.Getter;
import java.time.Duration;
import org.eclipse.microprofile.config.inject.ConfigProperty;

/**
 * Configuration of the auth feature. The token key is a secret: environment variables only in production.
 */
@Getter
@ApplicationScoped
public class AuthConfig {

    /** HMAC-SHA256 key of the access tokens: base64 of 32 random bytes. */
    @ConfigProperty(name = "paco.auth.access-token-key")
    String accessTokenKey;

    /** Login failures (wrong password, disabled account) allowed per client IP and per username within the window. */
    @ConfigProperty(name = "paco.auth.login-rate-limit.max-failures")
    int loginMaxFailures;

    /** How far back login failures count, as an ISO-8601 duration (PT15M). */
    @ConfigProperty(name = "paco.auth.login-rate-limit.window")
    Duration loginFailureWindow;

    /** How long refresh tokens past their expiry and ended sessions are kept, so their cause can still be answered. */
    @ConfigProperty(name = "paco.auth.cleanup.keep-for")
    Duration cleanupKeepFor;
}
