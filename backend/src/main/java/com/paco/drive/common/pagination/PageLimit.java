package com.paco.drive.common.pagination;

import com.paco.drive.common.enums.FieldRuleEnum;
import com.paco.drive.common.error.PacoException;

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
            throw invalid(FieldRuleEnum.MINIMUM, "must be at least " + MINIMUM);
        }

        if (limit > MAXIMUM) {
            throw invalid(FieldRuleEnum.MAXIMUM, "must be at most " + MAXIMUM);
        }

        return limit;
    }

    /** Rows to fetch for a page: one more than the limit, which tells whether another page follows. */
    public static int fetchSize(int limit) {
        return limit + 1;
    }

    private static PacoException invalid(FieldRuleEnum rule, String message) {
        return PacoException.invalidField(FIELD, rule, message);
    }
}
