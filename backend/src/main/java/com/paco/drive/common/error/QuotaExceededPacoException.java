package com.paco.drive.common.error;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.enums.ErrorCodeEnum;

/**
 * QUOTA_EXCEEDED: the request needs more bytes than the space has left; details.quota says how many.
 */
public class QuotaExceededPacoException extends PacoException {

    public QuotaExceededPacoException(long quotaBytes, long usedBytes, long requiredBytes) {
        super(ErrorCodeEnum.QUOTA_EXCEEDED, details(quotaBytes, usedBytes, requiredBytes));
    }

    private static ErrorEnvelope.Details details(long quotaBytes, long usedBytes, long requiredBytes) {
        ErrorEnvelope.Quota quota = ErrorEnvelope.Quota
            .builder()
            .quotaBytes(quotaBytes)
            .usedBytes(usedBytes)
            .requiredBytes(requiredBytes)
            .build();
        ErrorEnvelope.Details details = ErrorEnvelope.Details
            .builder()
            .quota(quota)
            .build();
        return details;
    }
}
