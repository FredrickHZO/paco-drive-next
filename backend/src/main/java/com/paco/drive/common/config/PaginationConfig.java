package com.paco.drive.common.config;

import jakarta.enterprise.context.ApplicationScoped;
import java.time.Duration;
import lombok.Getter;
import org.eclipse.microprofile.config.inject.ConfigProperty;

/**
 * Configuration of paginated lists.
 */
@Getter
@ApplicationScoped
public class PaginationConfig {

    /** How long a nextCursor stays valid, as an ISO-8601 duration; the contract asks for at least 1 hour. */
    @ConfigProperty(name = "paco.pagination.cursor-lifetime")
    Duration cursorLifetime;
}
