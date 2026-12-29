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

    /** 2nd: the line in, with the requestId already set. */
    public static final int REQUEST_ACCESS_LOG = Priorities.USER + 10;

    /** 3rd, after routing: authentication, so its 401s are logged too. */
    public static final int REQUEST_BEARER_AUTH = Priorities.USER + 20;

    // Response filters: the HIGHER value runs FIRST (JAX-RS reverses the order on the way out).

    /** 1st: completes the success envelope and sets its status. */
    public static final int RESPONSE_API_RESULT = Priorities.USER + 100;

    /** 2nd: the line out, with the final status. */
    public static final int RESPONSE_ACCESS_LOG = Priorities.USER + 10;

    /** Last: the header, then the requestId leaves the log context. */
    public static final int RESPONSE_REQUEST_ID = Priorities.USER;

    private FilterOrder() {}
}
