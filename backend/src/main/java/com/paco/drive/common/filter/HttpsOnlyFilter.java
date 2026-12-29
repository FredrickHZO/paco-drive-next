package com.paco.drive.common.filter;

import com.paco.drive.common.api.CurrentClient;
import com.paco.drive.common.api.FieldError;
import com.paco.drive.common.api.HeaderNames;
import com.paco.drive.common.config.HttpConfig;
import com.paco.drive.common.enums.ErrorCode;
import com.paco.drive.common.enums.FieldRule;
import com.paco.drive.common.error.PacoException;
import jakarta.ws.rs.container.ContainerRequestContext;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.server.ServerRequestFilter;

/**
 * Refuses a request that did not arrive over HTTPS, before routing and authentication (contract): tokens and cookies
 * must never travel in clear text.
 */
@RequiredArgsConstructor
public class HttpsOnlyFilter {

    // The contract points at headers as header.<name>.
    private static final String FIELD = "header." + HeaderNames.X_FORWARDED_PROTO;

    private final HttpConfig httpConfig;
    private final CurrentClient currentClient;

    @ServerRequestFilter(preMatching = true, priority = FilterOrder.REQUEST_HTTPS_ONLY)
    public void requireHttps(ContainerRequestContext request) {
        if (!httpConfig.isRequireHttps() || currentClient.isHttps()) {
            return;
        }

        FieldError error = new FieldError(FIELD, "HTTPS required", FieldRule.HTTPS_REQUIRED);
        throw new PacoException(ErrorCode.VALIDATION_FAILED, List.of(error));
    }
}
