package com.paco.drive.common.api;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import java.util.List;
import lombok.Builder;
import lombok.Getter;

/**
 * The body of every error JSON response (contract {@code ErrorResponse}).
 * {@code errors} is present only for {@code VALIDATION_FAILED} and {@code UPLOAD_METADATA_INVALID}.
 */
@Getter
@Builder
@JsonPropertyOrder({"code", "reason", "message", "requestId", "errors"})
public class ErrorEnvelope {

    private final String code;
    private final String reason;
    private final String message;
    private final String requestId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private final List<FieldError> errors;
}
