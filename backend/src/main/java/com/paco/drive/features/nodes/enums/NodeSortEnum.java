package com.paco.drive.features.nodes.enums;

import com.paco.drive.common.enums.FieldRuleEnum;
import com.paco.drive.common.error.PacoException;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * How a folder's files are sorted (contract {@code sort}); folders always come first, sorted by name.
 */
@Getter
@RequiredArgsConstructor
public enum NodeSortEnum {

    NAME("name"),
    SIZE("size"),
    MODIFIED_AT("modifiedAt"),
    TYPE("type");

    /** The value of the query parameter, as the contract spells it. */
    private final String value;

    /** The sort a request asks for; an unknown value is VALIDATION_FAILED (query.sort, enum). */
    public static NodeSortEnum fromQuery(String value) {
        for (NodeSortEnum sort : values()) {
            if (sort.value.equals(value)) {
                return sort;
            }
        }

        throw PacoException.invalidField("query.sort", FieldRuleEnum.ENUM, "unknown sort");
    }
}
