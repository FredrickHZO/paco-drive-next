package com.paco.drive.common.filter;

import com.paco.drive.common.api.CurrentClient;
import com.paco.drive.common.logging.LogRedactor;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerResponseContext;
import jakarta.ws.rs.core.UriInfo;
import java.time.Duration;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;
import org.jboss.resteasy.reactive.server.ServerRequestFilter;
import org.jboss.resteasy.reactive.server.ServerResponseFilter;

/**
 * One log line when a request comes in and one when its response goes out, with status and duration. Paths are
 * redacted ({@link LogRedactor}). The requestId at the start of each line comes from the MDC, where
 * {@link RequestIdFilter} puts it before this filter runs and removes it after.
 */
@JBossLog
@RequiredArgsConstructor
public class AccessLogFilter {

    /** Where the arrival time waits on the request until the response goes out. */
    private static final String START_NANOS = AccessLogFilter.class.getName() + ".startNanos";

    private final CurrentClient currentClient;

    @ServerRequestFilter(preMatching = true, priority = FilterOrder.REQUEST_ACCESS_LOG)
    public void logRequestIn(ContainerRequestContext request) {
        request.setProperty(START_NANOS, System.nanoTime());

        String path = pathOf(request.getUriInfo());
        String client = currentClient.getAddress().getHostAddress();
        log.infof("--> %s %s from %s", request.getMethod(), path, client);
    }

    @ServerResponseFilter(priority = FilterOrder.RESPONSE_ACCESS_LOG)
    public void logResponseOut(ContainerRequestContext request, ContainerResponseContext response) {
        long startNanos = (long) request.getProperty(START_NANOS);
        long elapsedNanos = System.nanoTime() - startNanos;
        Duration elapsed = Duration.ofNanos(elapsedNanos);

        String path = pathOf(request.getUriInfo());
        log.infof("<-- %d %s %s %dms", response.getStatus(), request.getMethod(), path, elapsed.toMillis());
    }

    private static String pathOf(UriInfo uriInfo) {
        String query = uriInfo.getRequestUri().getRawQuery();
        String path = uriInfo.getRequestUri().getRawPath();
        String pathAndQuery = query == null ? path : path + "?" + query;

        return LogRedactor.redactPath(pathAndQuery);
    }
}
