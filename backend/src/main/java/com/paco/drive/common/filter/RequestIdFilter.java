package com.paco.drive.common.filter;

import com.paco.drive.common.api.CurrentRequestId;
import com.paco.drive.common.api.HeaderNames;
import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.id.PrefixEnum;
import com.paco.drive.common.logging.LogContext;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerResponseContext;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.server.ServerRequestFilter;
import org.jboss.resteasy.reactive.server.ServerResponseFilter;

/**
 * Gives every request a server-generated requestId (a client-sent {@code X-Request-Id} is ignored): it goes in the
 * envelope, on every log line of the request (through the MDC) and in the {@code X-Request-Id} response header.
 */
@RequiredArgsConstructor
public class RequestIdFilter {

    private final CurrentRequestId currentRequestId;
    private final IdGenerator idGenerator;

    @ServerRequestFilter(preMatching = true, priority = FilterOrder.REQUEST_ID)
    public void assignRequestId(ContainerRequestContext request) {
        String requestId = idGenerator.newId(PrefixEnum.REQUEST);
        currentRequestId.setRequestId(requestId);
        LogContext.putRequestId(requestId);
    }

    @ServerResponseFilter(priority = FilterOrder.RESPONSE_REQUEST_ID)
    public void returnRequestId(ContainerResponseContext response) {
        response.getHeaders().putSingle(HeaderNames.X_REQUEST_ID, currentRequestId.getRequestId());
        LogContext.clear();
    }

}
