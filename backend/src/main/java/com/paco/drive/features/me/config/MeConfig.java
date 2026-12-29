package com.paco.drive.features.me.config;

import jakarta.enterprise.context.ApplicationScoped;
import java.time.Duration;
import lombok.Getter;
import org.eclipse.microprofile.config.inject.ConfigProperty;

/**
 * Configuration of the me feature.
 */
@Getter
@ApplicationScoped
public class MeConfig {

    /** Wrong current passwords allowed per account within the window, on PUT /me/password. */
    @ConfigProperty(name = "paco.me.password-rate-limit.max-failures")
    int passwordMaxFailures;

    /** How far back wrong current passwords count, as an ISO-8601 duration (PT15M). */
    @ConfigProperty(name = "paco.me.password-rate-limit.window")
    Duration passwordFailureWindow;
}
