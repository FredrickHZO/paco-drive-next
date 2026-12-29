package com.paco.drive.common.api;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import com.paco.drive.common.enums.SuccessCodeEnum;
import lombok.Getter;
import lombok.Setter;

/**
 * The body of every successful JSON response (contract {@code SuccessEnvelope} plus {@code data}).
 * Controllers return it; {@link com.paco.drive.common.filter.ApiResultFilter} fills in the requestId and sets the
 * HTTP status from the code.
 *
 * @param <T> the type of {@code data}
 */
@Getter
@JsonPropertyOrder({"code", "reason", "message", "requestId", "data"})
public class ApiResult<T> {

    private final String code;
    private final String reason;
    private final String message;

    @Setter
    private String requestId;

    private final T data;

    @JsonIgnore
    private final SuccessCodeEnum successCode;

    private ApiResult(SuccessCodeEnum successCode, T data) {
        this.code = successCode.getCode();
        this.reason = successCode.name();
        this.message = successCode.getDefaultMessage();
        this.data = data;
        this.successCode = successCode;
    }

    public static <T> ApiResult<T> of(SuccessCodeEnum successCode, T data) {
        return new ApiResult<>(successCode, data);
    }
}
