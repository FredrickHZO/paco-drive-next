package com.paco.drive.features.admin.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Data;

/**
 * Body of {@code PATCH /admin/settings}: every field optional; a field left out is not changed.
 */
@Data
public class DtoUpdateSettingsRequest {

    /** Days before trash items are purged; only items trashed later get the new value. */
    @Min(1)
    @Max(365)
    private Integer trashRetentionDays;
}
