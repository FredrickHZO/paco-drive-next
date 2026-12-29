package com.paco.drive.common.logging;

/**
 * One run of a scheduled job, with its own id on every log line of the run, as a request has its requestId. Use it in
 * try-with-resources, so the id leaves the log context when the run ends.
 */
public final class JobRun implements AutoCloseable {

    private JobRun() {}

    public static JobRun start(String runId) {
        LogContext.putRequestId(runId);
        JobRun run = new JobRun();
        return run;
    }

    @Override
    public void close() {
        LogContext.clear();
    }
}
