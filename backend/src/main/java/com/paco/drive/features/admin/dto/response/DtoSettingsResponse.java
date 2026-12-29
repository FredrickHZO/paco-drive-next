package com.paco.drive.features.admin.dto.response;

import lombok.Data;

/**
 * The {@code data} of the settings endpoints (contract schema {@code Settings}).
 */
@Data
public class DtoSettingsResponse {

    private int trashRetentionDays;
}
