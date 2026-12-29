package com.paco.drive.features.nodes.error;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;

/**
 * INVALID_MOVE: a folder cannot move into itself or one of its descendants; the refused destination in
 * details.destinationId.
 */
public class InvalidMovePacoException extends PacoException {

    public InvalidMovePacoException(String destinationId) {
        super(ErrorCodeEnum.INVALID_MOVE, details(destinationId));
    }

    private static ErrorEnvelope.Details details(String destinationId) {
        ErrorEnvelope.Details details = ErrorEnvelope.Details
            .builder()
            .destinationId(destinationId)
            .build();
        return details;
    }
}
