package com.paco.drive.features.nodes.error;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;

/**
 * NOT_A_FOLDER on a destination (creating or moving into a file); the refused destination in details.destinationId.
 */
public class DestinationNotAFolderPacoException extends PacoException {

    public DestinationNotAFolderPacoException(String destinationId) {
        super(ErrorCodeEnum.NOT_A_FOLDER, details(destinationId));
    }

    private static ErrorEnvelope.Details details(String destinationId) {
        ErrorEnvelope.Details details = ErrorEnvelope.Details
            .builder()
            .destinationId(destinationId)
            .build();
        return details;
    }
}
