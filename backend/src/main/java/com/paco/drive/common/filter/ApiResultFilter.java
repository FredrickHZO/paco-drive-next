package com.paco.drive.common.filter;

import com.paco.drive.common.api.ApiResult;
import com.paco.drive.common.api.CurrentRequestId;
import jakarta.ws.rs.container.ContainerResponseContext;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.server.ServerResponseFilter;

/**
 * Completes every {@link ApiResult} a controller returns: the requestId of the current request, and the HTTP status
 * of its success code.
 */
@RequiredArgsConstructor
public class ApiResultFilter {

    private final CurrentRequestId currentRequestId;

    @ServerResponseFilter(priority = FilterOrder.RESPONSE_API_RESULT)
    public void completeApiResult(ContainerResponseContext response) {
        if (!(response.getEntity() instanceof ApiResult<?> result)) {
            return;
        }
        result.setRequestId(currentRequestId.getRequestId());
        response.setStatus(result.getSuccessCode().getHttpStatus());
    }
}
