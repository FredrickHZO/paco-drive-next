package com.paco.drive.features.uploads.config;

import jakarta.enterprise.context.ApplicationScoped;
import java.time.Duration;
import lombok.Getter;
import org.eclipse.microprofile.config.inject.ConfigProperty;

/**
 * Configuration of uploads.
 */
@Getter
@ApplicationScoped
public class UploadsConfig {

    /** An incomplete upload expires this long after its creation or its last stored byte, whichever is later. */
    @ConfigProperty(name = "paco.uploads.expiry")
    Duration expiry;
}
