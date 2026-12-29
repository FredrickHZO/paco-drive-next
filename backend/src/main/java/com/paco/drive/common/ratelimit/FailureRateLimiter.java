package com.paco.drive.common.ratelimit;

import com.paco.drive.common.error.RateLimitedPacoException;
import java.time.Duration;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Counts failures per key in a sliding window, in memory (the backend is one process; counters reset on restart).
 * A key is limited once it has maxFailures failures in the last window. Each key keeps at most maxFailures times.
 * Time is measured with System.nanoTime, which never jumps: moving the wall clock neither extends nor clears a limit.
 */
public class FailureRateLimiter {

    // Above this many keys, a write also drops every key whose failures have all left the window.
    private static final int SWEEP_THRESHOLD = 10_000;
    private static final Duration MINIMUM_RETRY_AFTER = Duration.ofSeconds(1);

    private final int maxFailures;
    private final long windowNanos;
    private final Map<String, Deque<Long>> failures = new ConcurrentHashMap<>();

    public FailureRateLimiter(int maxFailures, Duration window) {
        this.maxFailures = maxFailures;
        this.windowNanos = window.toNanos();
    }

    public boolean isLimited(String key) {
        Deque<Long> times = failures.get(key);
        if (times == null) {
            return false;
        }

        long now = System.nanoTime();
        synchronized (times) {
            dropExpired(times, now);
            return times.size() >= maxFailures;
        }
    }

    /** RATE_LIMITED with its Retry-After when the key is limited; nothing otherwise. */
    public void requireNotLimited(String key) {
        if (!isLimited(key)) {
            return;
        }

        Duration retryAfter = retryAfter(key);
        throw new RateLimitedPacoException(retryAfter);
    }

    /** How long until the oldest failure leaves the window, so the key is no longer limited; at least one second. */
    public Duration retryAfter(String key) {
        Deque<Long> times = failures.get(key);
        if (times == null) {
            return MINIMUM_RETRY_AFTER;
        }

        long now = System.nanoTime();
        synchronized (times) {
            dropExpired(times, now);
            if (times.isEmpty()) {
                return MINIMUM_RETRY_AFTER;
            }

            long elapsedNanos = now - times.peekFirst();
            Duration wait = Duration.ofNanos(windowNanos - elapsedNanos);

            // Whole seconds, rounded up: the client must never come back before the key is free.
            long seconds = wait.toSeconds();
            if (wait.minusSeconds(seconds).isPositive()) {
                seconds++;
            }

            Duration retryAfter = Duration.ofSeconds(seconds);
            return retryAfter.compareTo(MINIMUM_RETRY_AFTER) < 0 ? MINIMUM_RETRY_AFTER : retryAfter;
        }
    }

    public void recordFailure(String key) {
        long now = System.nanoTime();
        Deque<Long> times = failures.computeIfAbsent(key, newKey -> new ArrayDeque<>());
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

    private void sweep(long now) {
        failures.entrySet().removeIf(entry -> {
            synchronized (entry.getValue()) {
                dropExpired(entry.getValue(), now);
                return entry.getValue().isEmpty();
            }
        });
    }

    // nanoTime values are compared by difference only, as the JDK requires.
    private void dropExpired(Deque<Long> times, long now) {
        while (!times.isEmpty() && now - times.peekFirst() >= windowNanos) {
            times.removeFirst();
        }
    }
}
