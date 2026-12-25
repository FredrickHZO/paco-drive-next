package com.paco.drive.common.error;

import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.api.FieldError;
import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.logging.RequestContext;
import jakarta.ws.rs.NotAllowedException;
import jakarta.ws.rs.NotFoundException;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;
import org.jboss.resteasy.reactive.server.ServerExceptionMapper;

/**
 * The single place that turns exceptions into error responses. No other code builds an error response.
 */
@JBossLog
@RequiredArgsConstructor
public class GlobalExceptionHandler {

    private final RequestContext requestContext;

    /** A rule failed in a service. */
    @ServerExceptionMapper
    public Response onPacoException(PacoException exception) {
        log.infof("Rejected %s: %s", exception.getCode().name(), exception.getMessage());

        return error(exception.getCode(), exception.getMessage(), exception.getErrors());
    }

    /** Unknown path: the contract answers NOT_FOUND. */
    @ServerExceptionMapper
    public Response onNotFound(NotFoundException exception) {
        log.info("Rejected NOT_FOUND: unknown path");

        return error(ErrorCode.NOT_FOUND, null, null);
    }

    /** Known path, unknown method: the contract answers NOT_FOUND too, never 405. */
    @ServerExceptionMapper
    public Response onNotAllowed(NotAllowedException exception) {
        log.info("Rejected NOT_FOUND: unknown method");

        return error(ErrorCode.NOT_FOUND, null, null);
    }

    /** Anything unexpected: INTERNAL_ERROR, with the stack trace only in the log. */
    @ServerExceptionMapper
    public Response onUnexpected(Throwable throwable) {
        log.error("Unexpected error", throwable);

        return error(ErrorCode.INTERNAL_ERROR, null, null);
    }

    private Response error(ErrorCode code, String message, List<FieldError> errors) {
        ErrorEnvelope body = ErrorEnvelope
            .builder()
            .code(code.getCode())
            .reason(code.name())
            .message(message != null ? message : code.getDefaultMessage())
            .requestId(requestContext.getRequestId())
            .errors(errors == null || errors.isEmpty() ? null : errors)
            .build();

        return Response
            .status(code.getHttpStatus())
            .type(MediaType.APPLICATION_JSON_TYPE)
            .entity(body)
            .build();
    }
}
