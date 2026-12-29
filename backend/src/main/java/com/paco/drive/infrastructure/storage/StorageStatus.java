package com.paco.drive.infrastructure.storage;

import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import lombok.Getter;

/**
 * Whether the storage disk is usable right now, as the last probe found it. Content operations read it; only the probe
 * job writes it.
 */
@Getter
@ApplicationScoped
public class StorageStatus {

    private volatile boolean probed;
    private volatile boolean available;

    /** When the storage last became unavailable; null while it is available. */
    private volatile Instant unavailableSince;

    /** Records a probe; true when it is the first one or the availability changed. */
    public synchronized boolean record(boolean availableNow, Instant now) {
        boolean changed = !probed || availableNow != available;
        if (changed && !availableNow) {
            unavailableSince = now;
        }

        if (availableNow) {
            unavailableSince = null;
        }

        probed = true;
        available = availableNow;
        return changed;
    }
}
