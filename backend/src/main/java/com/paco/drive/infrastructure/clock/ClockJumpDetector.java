package com.paco.drive.infrastructure.clock;

import java.time.Duration;
import java.time.Instant;

/**
 * Tells a destructive job whether the wall clock moved against the monotonic clock since its last run (an NTP fix, a
 * manual change): then the job skips that run instead of deleting by a wrong date. One instance per job.
 */
public class ClockJumpDetector {

    private static final Duration TOLERATED_DRIFT = Duration.ofMinutes(5);

    private Instant lastWall;
    private long lastNanos;

    /**
     * True when the wall clock moved more than 5 minutes against the monotonic clock since the previous call, or when
     * there is no previous call yet (the first run only takes the reference). Every call becomes the new reference.
     */
    public synchronized boolean jumpedSinceLastRun(Instant wallNow) {
        long nanosNow = System.nanoTime();
        boolean firstRun = lastWall == null;
        boolean jumped = !firstRun && drift(wallNow, nanosNow).compareTo(TOLERATED_DRIFT) > 0;

        lastWall = wallNow;
        lastNanos = nanosNow;
        return firstRun || jumped;
    }

    private Duration drift(Instant wallNow, long nanosNow) {
        Duration wallElapsed = Duration.between(lastWall, wallNow);
        Duration realElapsed = Duration.ofNanos(nanosNow - lastNanos);
        Duration difference = wallElapsed.minus(realElapsed);
        return difference.abs();
    }
}
