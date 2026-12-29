package com.paco.drive.common.filter;

import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.error.UnauthenticatedPacoException;
import com.paco.drive.common.logging.LogContext;
import com.paco.drive.common.security.CurrentSession;
import com.paco.drive.common.security.ISessionVerifier;
import com.paco.drive.common.security.PublicEndpoint;
import com.paco.drive.common.security.VerifiedSession;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ResourceInfo;
import jakarta.ws.rs.core.HttpHeaders;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.server.ServerRequestFilter;

/**
 * Requires a valid bearer on every endpoint not marked {@link PublicEndpoint}. Runs after routing, so unknown paths
 * answer NOT_FOUND before any authentication.
 */
@RequiredArgsConstructor
public class BearerAuthFilter {

    // The scheme is case-insensitive (RFC 9110).
    private static final Pattern BEARER = Pattern.compile("^(?i:Bearer) (?<token>\\S+)$");

    private final ISessionVerifier sessionVerifier;
    private final CurrentSession currentSession;

    @ServerRequestFilter(priority = FilterOrder.REQUEST_BEARER_AUTH)
    public void requireBearer(ContainerRequestContext request, ResourceInfo resource) {
        if (resource.getResourceMethod().isAnnotationPresent(PublicEndpoint.class)) {
            return;
        }

        String header = request.getHeaderString(HttpHeaders.AUTHORIZATION);
        if (header == null) {
            throw new UnauthenticatedPacoException();
        }

        Matcher matcher = BEARER.matcher(header);
        if (!matcher.matches()) {
            throw new UnauthenticatedPacoException();
        }

        VerifiedSession verifiedSession = sessionVerifier.verify(matcher.group("token"));
        currentSession.setVerifiedSession(verifiedSession);
        LogContext.putSession(verifiedSession.getAccountId(), verifiedSession.getSessionId(), verifiedSession.getDeviceName());
    }
}
