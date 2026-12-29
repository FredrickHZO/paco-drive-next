package com.paco.drive.common.filter;

import com.paco.drive.common.api.CurrentRequestId;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerResponseContext;
import java.security.SecureRandom;
import java.util.HexFormat;
import lombok.RequiredArgsConstructor;
import org.jboss.logging.MDC;
import org.jboss.resteasy.reactive.server.ServerRequestFilter;
import org.jboss.resteasy.reactive.server.ServerResponseFilter;

/**
 * Gives every request a server-generated requestId (a client-sent {@code X-Request-Id} is ignored): it goes in the
 * envelope, on every log line of the request (through the MDC) and in the {@code X-Request-Id} response header.
 */
@RequiredArgsConstructor
public class RequestIdFilter {

    public static final String MDC_REQUEST_ID = "requestId";
    public static final String HEADER_REQUEST_ID = "X-Request-Id";

    private static final String REQUEST_ID_PREFIX = "req_";
    /** 128 random bits */
    private static final int REQUEST_ID_BYTES = 16;

    private static final SecureRandom RANDOM = new SecureRandom();

    private final CurrentRequestId currentRequestId;

    @ServerRequestFilter(preMatching = true, priority = FilterOrder.REQUEST_ID)
    public void assignRequestId(ContainerRequestContext request) {
        String requestId = newRequestId();
        currentRequestId.setRequestId(requestId);
        MDC.put(MDC_REQUEST_ID, requestId);
    }

    @ServerResponseFilter(priority = FilterOrder.RESPONSE_REQUEST_ID)
    public void returnRequestId(ContainerResponseContext response) {
        response.getHeaders().putSingle(HEADER_REQUEST_ID, currentRequestId.getRequestId());
        MDC.remove(MDC_REQUEST_ID);
    }

    private static String newRequestId() {
        byte[] bytes = new byte[REQUEST_ID_BYTES];
        RANDOM.nextBytes(bytes);

        String randomHex = HexFormat.of().formatHex(bytes);
        return REQUEST_ID_PREFIX + randomHex;
    }
}
