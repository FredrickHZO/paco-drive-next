package com.paco.drive.infrastructure.clock;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.enterprise.inject.Produces;
import java.time.Clock;
import java.time.ZoneOffset;

/**
 * The system clock, injectable as {@link Clock}: services and jobs read the time from it, never directly, so it can be
 * replaced (tests, the wall-clock checks of destructive jobs). It ticks in whole milliseconds, the contract's
 * precision for timestamps.
 */
@ApplicationScoped
public class ClockProducer {

    @Produces
    @ApplicationScoped
    public Clock clock() {
        return Clock.tickMillis(ZoneOffset.UTC);
    }
}
