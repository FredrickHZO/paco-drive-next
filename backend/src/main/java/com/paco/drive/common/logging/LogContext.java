package com.paco.drive.common.logging;

import org.jboss.logging.MDC;

/**
 * What every log line of a request or job run carries (backend-architecture.md, Logging): the requestId, and once the
 * caller is known, its account, session and device name. Kept in the MDC; all of it leaves when the response goes
 * out, so a worker thread never carries one request's identity into the next.
 */
public final class LogContext {

    public static final String REQUEST_ID = "requestId";
    public static final String ACCOUNT_ID = "accountId";
    public static final String SESSION_ID = "sessionId";
    public static final String DEVICE_NAME = "deviceName";

    private LogContext() {}

    public static void putRequestId(String requestId) {
        MDC.put(REQUEST_ID, requestId);
    }

    /** From the moment the session is known: after the bearer check, or once login, refresh or logout found it. */
    public static void putSession(String accountId, String sessionId, String deviceName) {
        MDC.put(ACCOUNT_ID, accountId);
        MDC.put(SESSION_ID, sessionId);
        if (deviceName != null) {
            MDC.put(DEVICE_NAME, deviceName);
        }
    }

    public static void clear() {
        MDC.remove(REQUEST_ID);
        MDC.remove(ACCOUNT_ID);
        MDC.remove(SESSION_ID);
        MDC.remove(DEVICE_NAME);
    }
}
