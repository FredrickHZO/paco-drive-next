package com.paco.drive.common.logging;

import com.paco.drive.common.filter.RequestIdFilter;
import org.jboss.logging.MDC;

/**
 * One run of a scheduled job, with its own id on every log line of the run, as a request has its requestId. Use it in
 * try-with-resources, so the id leaves the log context when the run ends.
 */
public final class JobRun implements AutoCloseable {

    private JobRun() {}

    public static JobRun start(String runId) {
        MDC.put(RequestIdFilter.MDC_REQUEST_ID, runId);
        JobRun run = new JobRun();
        return run;
    }

    @Override
    public void close() {
        MDC.remove(RequestIdFilter.MDC_REQUEST_ID);
    }
}
