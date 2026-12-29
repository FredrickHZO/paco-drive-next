package com.paco.drive.common.api;

import com.paco.drive.common.enums.FieldRuleEnum;
import lombok.AllArgsConstructor;
import lombok.Getter;

/**
 * One invalid input (contract {@code FieldError}).
 * {@code field} is a JSON Pointer for body fields ({@code /permissions/read}), {@code query.<name>},
 * {@code header.<name>} or {@code header.Upload-Metadata.<key>}.
 */
@Getter
@AllArgsConstructor
public class FieldError {

    private final String field;
    private final String message;
    private final FieldRuleEnum rule;
}
