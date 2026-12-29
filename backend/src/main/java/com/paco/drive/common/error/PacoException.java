package com.paco.drive.common.error;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.api.FieldError;
import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.enums.FieldRuleEnum;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import lombok.Getter;

/**
 * The only exception services throw when a rule fails (itself or a named subclass), and the form every error takes
 * before {@link GlobalExceptionHandler} renders it. The message is always the catalog's.
 */
@Getter
public class PacoException extends RuntimeException {

    private final ErrorCodeEnum code;
    private final List<FieldError> errors;
    private final ErrorEnvelope.Details details;

    /** Headers the error response must carry, written as they are (a cleared cookie, Retry-After). */
    private final Map<String, String> responseHeaders = new LinkedHashMap<>();

    public PacoException(ErrorCodeEnum code) {
        this(code, List.of(), null);
    }

    public PacoException(ErrorCodeEnum code, List<FieldError> errors) {
        this(code, errors, null);
    }

    public PacoException(ErrorCodeEnum code, ErrorEnvelope.Details details) {
        this(code, List.of(), details);
    }

    private PacoException(ErrorCodeEnum code, List<FieldError> errors, ErrorEnvelope.Details details) {
        super(code.getDefaultMessage());
        this.code = code;
        this.errors = List.copyOf(errors);
        this.details = details;
    }

    /** VALIDATION_FAILED for one field: a query parameter, a header, a cursor... */
    public static PacoException invalidField(String field, FieldRuleEnum rule, String message) {
        FieldError error = new FieldError(field, message, rule);
        return new PacoException(ErrorCodeEnum.VALIDATION_FAILED, List.of(error));
    }

    public PacoException withResponseHeader(String name, String value) {
        responseHeaders.put(name, value);
        return this;
    }
}
