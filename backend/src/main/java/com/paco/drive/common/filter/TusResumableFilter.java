package com.paco.drive.common.filter;

import com.paco.drive.common.api.HeaderNames;
import com.paco.drive.common.api.TusEndpoint;
import com.paco.drive.common.api.TusProtocol;
import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;
import jakarta.ws.rs.HttpMethod;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ResourceInfo;
import org.jboss.resteasy.reactive.server.ServerRequestFilter;

/**
 * A tus request must say Tus-Resumable: 1.0.0, except OPTIONS (tus 1.0.0). Otherwise TUS_VERSION_UNSUPPORTED with the
 * versions this server speaks, before authentication (contract: HTTPS, then 412, then 401).
 */
public class TusResumableFilter {

    @ServerRequestFilter(priority = FilterOrder.REQUEST_TUS_RESUMABLE)
    public void requireTusVersion(ContainerRequestContext request, ResourceInfo resource) {
        boolean tus = resource.getResourceMethod().isAnnotationPresent(TusEndpoint.class);
        if (!tus || request.getMethod().equals(HttpMethod.OPTIONS)) {
            return;
        }

        String version = request.getHeaderString(HeaderNames.TUS_RESUMABLE);
        if (TusProtocol.VERSION.equals(version)) {
            return;
        }

        throw new PacoException(ErrorCodeEnum.TUS_VERSION_UNSUPPORTED).withResponseHeader(HeaderNames.TUS_VERSION, TusProtocol.VERSION);
    }
}
