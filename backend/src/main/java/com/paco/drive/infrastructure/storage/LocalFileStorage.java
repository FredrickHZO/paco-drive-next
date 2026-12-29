package com.paco.drive.infrastructure.storage;

import com.paco.drive.common.config.StorageConfig;
import jakarta.enterprise.context.ApplicationScoped;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.FileStore;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.util.List;
import lombok.RequiredArgsConstructor;

/**
 * Storage on a local disk (the bind-mounted storage root). The sentinel file is how an unmounted disk is told apart
 * from an empty folder: the mount point exists either way.
 */
@ApplicationScoped
@RequiredArgsConstructor
public class LocalFileStorage implements IFileStorage {

    private static final String SENTINEL = ".paco-storage";

    /** Committed content, uploads in progress, ZIP builds: one file system, so moving between them is atomic. */
    private static final List<String> AREAS = List.of("blobs", "uploads", "archives");

    private final StorageConfig storageConfig;

    @Override
    public boolean hasSentinel() {
        Path sentinel = storageConfig.getRoot().resolve(SENTINEL);
        return Files.exists(sentinel);
    }

    @Override
    public boolean holds(String storageId) {
        Path sentinel = storageConfig.getRoot().resolve(SENTINEL);
        try {
            String content = Files.readString(sentinel, StandardCharsets.UTF_8);
            return content.strip().equals(storageId);
        } catch (IOException unreadable) {
            return false;
        }
    }

    @Override
    public void initialize(String storageId) throws IOException {
        Path root = storageConfig.getRoot();
        for (String area : AREAS) {
            Files.createDirectories(root.resolve(area));
        }

        // CREATE_NEW: never overwrite a sentinel. SYNC: on disk before the database records the ID.
        Path sentinel = root.resolve(SENTINEL);
        byte[] content = storageId.getBytes(StandardCharsets.UTF_8);
        Files.write(sentinel, content, StandardOpenOption.CREATE_NEW, StandardOpenOption.WRITE, StandardOpenOption.SYNC);
    }

    @Override
    public long freeBytes() throws IOException {
        FileStore disk = Files.getFileStore(storageConfig.getRoot());
        return disk.getUsableSpace();
    }
}
