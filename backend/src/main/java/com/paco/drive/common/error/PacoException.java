package com.paco.drive.common.error;

import com.paco.drive.common.api.FieldError;
import com.paco.drive.common.enums.ErrorCode;
import java.util.List;
import lombok.Getter;

/**
 * The only exception services throw when a rule fails. {@link GlobalExceptionHandler} turns it into the contract's
 * error response. Later slices add {@code details} when they first need it.
 */
@Getter
public class PacoException extends RuntimeException {

    private final ErrorCode code;
    private final List<FieldError> errors;

    public PacoException(ErrorCode code) {
        this(code, code.getDefaultMessage(), List.of());
    }

    public PacoException(ErrorCode code, String message) {
        this(code, message, List.of());
    }

    public PacoException(ErrorCode code, List<FieldError> errors) {
        this(code, code.getDefaultMessage(), errors);
    }

    private PacoException(ErrorCode code, String message, List<FieldError> errors) {
        super(message);
        this.code = code;
        this.errors = List.copyOf(errors);
    }
}
