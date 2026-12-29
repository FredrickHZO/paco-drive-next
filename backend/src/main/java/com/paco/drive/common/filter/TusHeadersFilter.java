package com.paco.drive.common.filter;

import com.paco.drive.common.api.HeaderNames;
import com.paco.drive.common.api.TusEndpoint;
import com.paco.drive.common.api.TusProtocol;
import jakarta.ws.rs.container.ContainerResponseContext;
import jakarta.ws.rs.container.ResourceInfo;
import org.jboss.resteasy.reactive.server.ServerResponseFilter;

/**
 * Adds Tus-Resumable to every response of a {@link TusEndpoint}, errors included: tus clients reject a response
 * without it, and the upload would stall.
 */
public class TusHeadersFilter {

    @ServerResponseFilter(priority = FilterOrder.RESPONSE_TUS_HEADERS)
    public void addTusResumable(ContainerResponseContext response, ResourceInfo resource) {
        if (resource.getResourceMethod() == null || !resource.getResourceMethod().isAnnotationPresent(TusEndpoint.class)) {
            return;
        }

        response.getHeaders().putSingle(HeaderNames.TUS_RESUMABLE, TusProtocol.VERSION);
    }
}
