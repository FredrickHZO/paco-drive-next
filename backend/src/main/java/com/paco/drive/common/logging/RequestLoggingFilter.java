package com.paco.drive.common.logging;

import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerResponseContext;
import jakarta.ws.rs.core.UriInfo;
import java.security.SecureRandom;
import java.util.HexFormat;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;
import org.jboss.logging.MDC;
import org.jboss.resteasy.reactive.server.ServerRequestFilter;
import org.jboss.resteasy.reactive.server.ServerResponseFilter;

/**
 * Gives every request a server-generated requestId (a client-sent {@code X-Request-Id} is ignored), puts it on every
 * log line through the MDC, returns it in the {@code X-Request-Id} header, and logs one line in and one line out.
 */
@JBossLog
@RequiredArgsConstructor
public class RequestLoggingFilter {

    public static final String MDC_REQUEST_ID = "requestId";
    public static final String HEADER_REQUEST_ID = "X-Request-Id";

    private static final SecureRandom RANDOM = new SecureRandom();

    private final RequestContext requestContext;

    @ServerRequestFilter(preMatching = true)
    public void onRequest(ContainerRequestContext request) {
        String requestId = newRequestId();
        long startNanos = System.nanoTime();
        requestContext.setRequestId(requestId);
        requestContext.setStartNanos(startNanos);
        MDC.put(MDC_REQUEST_ID, requestId);

        String path = pathOf(request.getUriInfo());
        log.infof("--> %s %s", request.getMethod(), path);
    }

    @ServerResponseFilter
    public void onResponse(ContainerRequestContext request, ContainerResponseContext response) {
        response.getHeaders().putSingle(HEADER_REQUEST_ID, requestContext.getRequestId());

        String path = pathOf(request.getUriInfo());
        long millis = (System.nanoTime() - requestContext.getStartNanos()) / 1_000_000;
        log.infof("<-- %d %s %s %dms", response.getStatus(), request.getMethod(), path, millis);
        MDC.remove(MDC_REQUEST_ID);
    }

    private static String newRequestId() {
        byte[] bytes = new byte[8];
        RANDOM.nextBytes(bytes);
        return "req_" + HexFormat.of().formatHex(bytes);
    }

    private static String pathOf(UriInfo uriInfo) {
        String query = uriInfo.getRequestUri().getRawQuery();
        String path = uriInfo.getRequestUri().getRawPath();
        String pathAndQuery = query == null ? path : path + "?" + query;

        return LogRedactor.redactPath(pathAndQuery);
    }
}
