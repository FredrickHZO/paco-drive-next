package com.paco.drive.common.api;

import jakarta.enterprise.context.RequestScoped;
import lombok.Getter;
import lombok.Setter;

/**
 * The requestId of the current request: one instance per request. Written by
 * {@link com.paco.drive.common.filter.RequestIdFilter}; read by
 * {@link com.paco.drive.common.filter.ApiResultFilter} and
 * {@link com.paco.drive.common.error.GlobalExceptionHandler} for the envelope.
 */
@Getter
@Setter
@RequestScoped
public class CurrentRequestId {

    private String requestId;
}
