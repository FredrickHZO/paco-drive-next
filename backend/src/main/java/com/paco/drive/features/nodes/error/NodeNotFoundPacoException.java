package com.paco.drive.features.nodes.error;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;

/**
 * NOT_FOUND on a node operation, with the node in details.nodeId (contract): a node that does not exist,
 * is in another space or is in the trash, alike.
 */
public class NodeNotFoundPacoException extends PacoException {

    public NodeNotFoundPacoException(String nodeId) {
        super(ErrorCodeEnum.NOT_FOUND, details(nodeId));
    }

    private static ErrorEnvelope.Details details(String nodeId) {
        ErrorEnvelope.Details details = ErrorEnvelope.Details
            .builder()
            .nodeId(nodeId)
            .build();
        return details;
    }
}
