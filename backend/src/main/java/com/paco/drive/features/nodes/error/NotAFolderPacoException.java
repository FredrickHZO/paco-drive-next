package com.paco.drive.features.nodes.error;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;

/**
 * NOT_A_FOLDER when listing a file; the node in details.nodeId. A refused destination is
 * {@link DestinationNotAFolderPacoException}.
 */
public class NotAFolderPacoException extends PacoException {

    public NotAFolderPacoException(String nodeId) {
        super(ErrorCodeEnum.NOT_A_FOLDER, details(nodeId));
    }

    private static ErrorEnvelope.Details details(String nodeId) {
        ErrorEnvelope.Details details = ErrorEnvelope.Details
            .builder()
            .nodeId(nodeId)
            .build();
        return details;
    }
}
