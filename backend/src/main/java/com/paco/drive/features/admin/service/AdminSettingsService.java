package com.paco.drive.features.admin.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.dto.request.DtoUpdateSettingsRequest;
import com.paco.drive.features.admin.entity.SettingsEntity;
import com.paco.drive.features.admin.repository.SettingsRepository;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;

/**
 * The server settings, the one place that reads them (the trash will read trashRetentionDays from here).
 */
@Logged
@JBossLog
@ApplicationScoped
@RequiredArgsConstructor
public class AdminSettingsService {

    private final SettingsRepository settingsRepository;

    public SettingsEntity current() {
        SettingsEntity settings = settingsRepository.findTheRow();
        return settings;
    }

    /** Applies the fields the request sends. */
    public SettingsEntity update(DtoUpdateSettingsRequest request) {
        SettingsEntity settings = settingsRepository.findTheRowForUpdate();
        if (request.getTrashRetentionDays() == null) {
            return settings;
        }

        settings.setTrashRetentionDays(request.getTrashRetentionDays());
        settingsRepository.persist(settings);

        log.infof("Settings updated: trashRetentionDays=%d", settings.getTrashRetentionDays());
        return settings;
    }
}
