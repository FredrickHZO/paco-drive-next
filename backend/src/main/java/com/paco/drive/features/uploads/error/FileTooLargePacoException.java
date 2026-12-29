package com.paco.drive.features.uploads.error;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;

/**
 * FILE_TOO_LARGE on creation: Upload-Length is above the largest file accepted, in details.maxSizeBytes.
 */
public class FileTooLargePacoException extends PacoException {

    public FileTooLargePacoException(long maxSizeBytes) {
        super(ErrorCodeEnum.FILE_TOO_LARGE, details(maxSizeBytes));
    }

    private static ErrorEnvelope.Details details(long maxSizeBytes) {
        ErrorEnvelope.Details details = ErrorEnvelope.Details
            .builder()
            .maxSizeBytes(maxSizeBytes)
            .build();
        return details;
    }
}
