package com.paco.drive.features.admin.service;

import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.id.PrefixEnum;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.SettingsEntity;
import com.paco.drive.features.admin.repository.SettingsRepository;
import com.paco.drive.infrastructure.storage.IFileStorage;
import io.quarkus.arc.NoClassInterceptors;
import jakarta.enterprise.context.ApplicationScoped;
import java.io.IOException;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;

/**
 * Whether the storage disk in use is this installation's. Its identity is written once, at the first start, in the
 * settings row and in the disk's sentinel file; it is never written again, so an unmounted disk (an empty mount point)
 * can never be mistaken for a new one.
 */
@Logged
@JBossLog
@ApplicationScoped
@RequiredArgsConstructor
public class AdminStorageService {

    private final SettingsRepository settingsRepository;
    private final IFileStorage fileStorage;
    private final IdGenerator idGenerator;

    /** Whether the right disk is mounted; at the first start, prepares it first. Not logged by @Logged: see the job. */
    @NoClassInterceptors
    public boolean probe() {
        SettingsEntity settings = settingsRepository.findTheRowForUpdate();
        if (settings.getStorageId() != null) {
            return fileStorage.holds(settings.getStorageId());
        }

        // A sentinel with no ID recorded: the disk of another installation. Never adopted silently.
        if (fileStorage.hasSentinel()) {
            log.error("Storage unavailable: the storage root holds another installation's .paco-storage; remove it to use this disk");
            return false;
        }

        String storageId = idGenerator.newId(PrefixEnum.STORAGE);
        try {
            fileStorage.initialize(storageId);
        } catch (IOException failed) {
            log.errorf(failed, "Storage unavailable: the storage root could not be prepared");
            return false;
        }

        settings.setStorageId(storageId);
        settingsRepository.persist(settings);
        log.infof("Storage prepared at its first start: %s", storageId);
        return true;
    }
}
