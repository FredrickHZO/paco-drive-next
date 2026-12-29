package com.paco.drive.features.nodes.error;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;

/**
 * NESTING_LIMIT_EXCEEDED: the node, or something under it, would be deeper than the deepest level allowed, in
 * details.maxNestingDepth.
 */
public class NestingLimitExceededPacoException extends PacoException {

    public NestingLimitExceededPacoException(int maxNestingDepth) {
        super(ErrorCodeEnum.NESTING_LIMIT_EXCEEDED, details(maxNestingDepth));
    }

    private static ErrorEnvelope.Details details(int maxNestingDepth) {
        ErrorEnvelope.Details details = ErrorEnvelope.Details
            .builder()
            .maxNestingDepth(maxNestingDepth)
            .build();
        return details;
    }
}
