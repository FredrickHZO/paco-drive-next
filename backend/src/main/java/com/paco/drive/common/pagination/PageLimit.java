package com.paco.drive.common.pagination;

import com.paco.drive.common.api.FieldError;
import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.enums.FieldRule;
import com.paco.drive.common.error.PacoException;
import java.util.List;

/**
 * The contract's {@code limit} query parameter, shared by every list: 1 to 500, 100 when omitted.
 */
public final class PageLimit {

    private static final int DEFAULT = 100;
    private static final int MINIMUM = 1;
    private static final int MAXIMUM = 500;
    private static final String FIELD = "query.limit";

    private PageLimit() {}

    /** The limit to use, or VALIDATION_FAILED (query.limit, minimum or maximum). */
    public static int require(Integer limit) {
        if (limit == null) {
            return DEFAULT;
        }

        if (limit < MINIMUM) {
            throw invalid(FieldRule.MINIMUM, "must be at least " + MINIMUM);
        }

        if (limit > MAXIMUM) {
            throw invalid(FieldRule.MAXIMUM, "must be at most " + MAXIMUM);
        }

        return limit;
    }

    private static PacoException invalid(FieldRule rule, String message) {
        FieldError error = new FieldError(FIELD, message, rule);
        return new PacoException(ErrorCode.VALIDATION_FAILED, List.of(error));
    }
}
