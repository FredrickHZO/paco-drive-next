package com.paco.drive.common.logging;

import jakarta.enterprise.context.RequestScoped;
import lombok.Getter;
import lombok.Setter;

/**
 * Per-request values set by {@link RequestLoggingFilter}: the server-generated requestId and the start time.
 */
@Getter
@Setter
@RequestScoped
public class RequestContext {

    private String requestId;
    private long startNanos;
}
