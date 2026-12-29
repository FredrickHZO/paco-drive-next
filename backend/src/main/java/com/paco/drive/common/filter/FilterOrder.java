package com.paco.drive.common.filter;

import jakarta.ws.rs.Priorities;

/**
 * The priority of every HTTP filter, in one place. Requests and responses are two separate chains: values are
 * compared only within the same chain. A filter never writes its priority by hand.
 */
public final class FilterOrder {

    // Request filters: the LOWER value runs FIRST.

    /** 1st: every later log line and error carries the requestId. */
    public static final int REQUEST_ID = Priorities.USER;

    /** 2nd: who sent the request, for the log line and every later check. */
    public static final int REQUEST_CLIENT_ADDRESS = Priorities.USER + 5;

    /** 3rd: the line in, with the requestId and the client already set. */
    public static final int REQUEST_ACCESS_LOG = Priorities.USER + 10;

    /** 4th: plain HTTP is refused before anything else answers, 404 included; after the log, so refusals are logged. */
    public static final int REQUEST_HTTPS_ONLY = Priorities.USER + 15;

    /** 5th, after routing: tus requests without Tus-Resumable 1.0.0 are 412, before authentication (contract). */
    public static final int REQUEST_TUS_RESUMABLE = Priorities.USER + 17;

    /** 6th: authentication, so its 401s are logged too. */
    public static final int REQUEST_BEARER_AUTH = Priorities.USER + 20;

    /** 7th: admin-only endpoints, once the caller is known; before the body is read (403 before 400). */
    public static final int REQUEST_ADMIN_ONLY = Priorities.USER + 25;

    /** 8th: endpoints that change files, once the caller is known; before the body is read (403 before 400). */
    public static final int REQUEST_WRITE_PERMISSION = Priorities.USER + 30;

    // Response filters: the HIGHER value runs FIRST (JAX-RS reverses the order on the way out).

    /** First: completes the success envelope and sets its status. */
    public static final int RESPONSE_API_RESULT = Priorities.USER + 100;

    /** Then: tus endpoints carry Tus-Resumable, errors included. */
    public static final int RESPONSE_TUS_HEADERS = Priorities.USER + 50;

    /** Then: the line out, with the final status. */
    public static final int RESPONSE_ACCESS_LOG = Priorities.USER + 10;

    /** Last: the header, then the requestId leaves the log context. */
    public static final int RESPONSE_REQUEST_ID = Priorities.USER;

    private FilterOrder() {}
}
