package com.paco.drive.common.api;

import com.paco.drive.common.logging.RequestContext;
import jakarta.ws.rs.Priorities;
import jakarta.ws.rs.container.ContainerResponseContext;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.server.ServerResponseFilter;

/**
 * Completes every {@link ApiResult} a controller returns: the requestId of the current request, and the HTTP status
 * of its success code. Runs before the request logging filter, so the logged status is the final one.
 */
@RequiredArgsConstructor
public class ApiResultFilter {

    private final RequestContext requestContext;

    @ServerResponseFilter(priority = Priorities.USER + 100)
    public void completeApiResult(ContainerResponseContext response) {
        if (response.getEntity() instanceof ApiResult<?> result) {
            result.setRequestId(requestContext.getRequestId());
            response.setStatus(result.getSuccessCode().getHttpStatus());
        }
    }
}
