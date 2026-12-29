package com.paco.drive.features.nodes.error;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;

/**
 * ROOT_IMMUTABLE: a root folder cannot be renamed, moved or trashed through /nodes; the root in details.nodeId.
 */
public class RootImmutablePacoException extends PacoException {

    public RootImmutablePacoException(String nodeId) {
        super(ErrorCodeEnum.ROOT_IMMUTABLE, details(nodeId));
    }

    private static ErrorEnvelope.Details details(String nodeId) {
        ErrorEnvelope.Details details = ErrorEnvelope.Details
            .builder()
            .nodeId(nodeId)
            .build();
        return details;
    }
}
