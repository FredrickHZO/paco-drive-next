package com.paco.drive.common.error;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.api.FieldError;
import com.paco.drive.common.enums.ErrorCode;
import java.util.List;
import lombok.Getter;

/**
 * The only exception services throw when a rule fails, and the form every error takes before
 * {@link GlobalExceptionHandler} renders it. The message is always the catalog's.
 */
@Getter
public class PacoException extends RuntimeException {

    private final ErrorCode code;
    private final List<FieldError> errors;
    private final ErrorEnvelope.Details details;

    public PacoException(ErrorCode code) {
        this(code, List.of(), null);
    }

    public PacoException(ErrorCode code, List<FieldError> errors) {
        this(code, errors, null);
    }

    public PacoException(ErrorCode code, ErrorEnvelope.Details details) {
        this(code, List.of(), details);
    }

    private PacoException(ErrorCode code, List<FieldError> errors, ErrorEnvelope.Details details) {
        super(code.getDefaultMessage());
        this.code = code;
        this.errors = List.copyOf(errors);
        this.details = details;
    }
}
