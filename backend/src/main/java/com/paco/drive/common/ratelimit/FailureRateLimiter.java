package com.paco.drive.common.ratelimit;

import java.time.Duration;
import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Counts failures per key in a sliding window, in memory (the backend is one process; counters reset on restart).
 * A key is limited once it has maxFailures failures in the last window. Each key keeps at most maxFailures times.
 */
public class FailureRateLimiter {

    // Above this many keys, a write also drops every key whose failures have all left the window.
    private static final int SWEEP_THRESHOLD = 10_000;
    private static final Duration MINIMUM_RETRY_AFTER = Duration.ofSeconds(1);

    private final int maxFailures;
    private final Duration window;
    private final Map<String, Deque<Instant>> failures = new ConcurrentHashMap<>();

    public FailureRateLimiter(int maxFailures, Duration window) {
        this.maxFailures = maxFailures;
        this.window = window;
    }

    public boolean isLimited(String key, Instant now) {
        Deque<Instant> times = failures.get(key);
        if (times == null) {
            return false;
        }

        synchronized (times) {
            dropExpired(times, now);
            return times.size() >= maxFailures;
        }
    }

    /** How long until the oldest failure leaves the window, so the key is no longer limited; at least one second. */
    public Duration retryAfter(String key, Instant now) {
        Deque<Instant> times = failures.get(key);
        if (times == null) {
            return MINIMUM_RETRY_AFTER;
        }

        synchronized (times) {
            dropExpired(times, now);
            if (times.isEmpty()) {
                return MINIMUM_RETRY_AFTER;
            }

            Instant free = times.peekFirst().plus(window);
            Duration wait = Duration.between(now, free);

            // Whole seconds, rounded up: the client must never come back before the key is free.
            long seconds = wait.toSeconds();
            if (wait.minusSeconds(seconds).isPositive()) {
                seconds++;
            }

            Duration retryAfter = Duration.ofSeconds(seconds);
            return retryAfter.compareTo(MINIMUM_RETRY_AFTER) < 0 ? MINIMUM_RETRY_AFTER : retryAfter;
        }
    }

    public void recordFailure(String key, Instant now) {
        Deque<Instant> times = failures.computeIfAbsent(key, newKey -> new ArrayDeque<>());
        synchronized (times) {
            dropExpired(times, now);
            times.addLast(now);
            while (times.size() > maxFailures) {
                times.removeFirst();
            }
        }

        if (failures.size() > SWEEP_THRESHOLD) {
            sweep(now);
        }
    }

    public void reset(String key) {
        failures.remove(key);
    }

    private void sweep(Instant now) {
        failures.entrySet().removeIf(entry -> {
            synchronized (entry.getValue()) {
                dropExpired(entry.getValue(), now);
                return entry.getValue().isEmpty();
            }
        });
    }

    private void dropExpired(Deque<Instant> times, Instant now) {
        Instant windowStart = now.minus(window);
        while (!times.isEmpty() && !times.peekFirst().isAfter(windowStart)) {
            times.removeFirst();
        }
    }
}
