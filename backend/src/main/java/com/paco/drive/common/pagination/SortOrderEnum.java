package com.paco.drive.common.pagination;

import com.paco.drive.common.enums.FieldRuleEnum;
import com.paco.drive.common.error.PacoException;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * The direction of a sorted list (contract {@code order}), and what it means in SQL: the ORDER BY direction, and the
 * comparison that finds the rows after a cursor.
 */
@Getter
@RequiredArgsConstructor
public enum SortOrderEnum {

    ASC("asc", "ASC", ">"),
    DESC("desc", "DESC", "<");

    /** The value of the query parameter, as the contract spells it. */
    private final String value;

    private final String sqlDirection;

    /** The rows after a position: greater when ascending, smaller when descending. */
    private final String sqlAfter;

    /** The order a request asks for; an unknown value is VALIDATION_FAILED (query.order, enum). */
    public static SortOrderEnum fromQuery(String value) {
        for (SortOrderEnum order : values()) {
            if (order.value.equals(value)) {
                return order;
            }
        }

        throw PacoException.invalidField("query.order", FieldRuleEnum.ENUM, "unknown order");
    }
}
