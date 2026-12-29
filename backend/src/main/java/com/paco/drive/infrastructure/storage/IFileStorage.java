package com.paco.drive.infrastructure.storage;

import java.io.IOException;

/**
 * File content on a storage disk. It performs technical operations only: what may be written, and where, is decided
 * by the services that call it. Content operations arrive with uploads and downloads.
 */
public interface IFileStorage {

    /** Whether the storage root holds a sentinel file at all. */
    boolean hasSentinel();

    /** Whether the sentinel file is there and names this storage: the right disk is mounted. */
    boolean holds(String storageId);

    /** Prepares an empty storage root: its areas, then the sentinel naming storageId. */
    void initialize(String storageId) throws IOException;

    /** Bytes the disk can still take. */
    long freeBytes() throws IOException;
}
