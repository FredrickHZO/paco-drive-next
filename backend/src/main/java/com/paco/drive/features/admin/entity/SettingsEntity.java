package com.paco.drive.features.admin.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "settings")
@Getter
@Setter
public class SettingsEntity {

    /** Always 1. */
    @Id
    @Column(name = "id")
    private Short id;

    /** 1 to 365. */
    @Column(name = "trash_retention_days")
    private Integer trashRetentionDays;

    /** The storage disk's identity, also in its sentinel file; null until the first start. */
    @Column(name = "storage_id")
    private String storageId;
}
