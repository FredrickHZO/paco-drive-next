package com.paco.drive.features.admin.repository;

import com.paco.drive.features.admin.entity.SettingsEntity;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.LockModeType;

/**
 * The settings table has exactly one row, id 1, inserted by V1; the database refuses a second one.
 */
@ApplicationScoped
public class SettingsRepository implements PanacheRepositoryBase<SettingsEntity, Short> {

    private static final short THE_ROW = 1;

    public SettingsEntity findTheRow() {
        SettingsEntity settings = findById(THE_ROW);
        return settings;
    }

    /** SELECT ... FOR UPDATE: two settings changes are applied one after the other. */
    public SettingsEntity findTheRowForUpdate() {
        SettingsEntity settings = findById(THE_ROW, LockModeType.PESSIMISTIC_WRITE);
        return settings;
    }
}
