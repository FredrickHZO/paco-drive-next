package com.paco.drive.jobs;

import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.id.PrefixEnum;
import com.paco.drive.common.logging.JobRun;
import com.paco.drive.features.auth.facade.AuthFacade;
import com.paco.drive.infrastructure.clock.ClockJumpDetector;
import io.quarkus.scheduler.Scheduled;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Clock;
import java.time.Instant;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;

/**
 * Deletes refresh tokens and sessions that are no longer needed to answer anything. Destructive, so a run is skipped
 * when the wall clock jumped since the previous one; the first run after startup only takes the clock reference.
 */
@JBossLog
@ApplicationScoped
@RequiredArgsConstructor
public class AuthCleanupJob {

    private final AuthFacade authFacade;
    private final IdGenerator idGenerator;
    private final Clock clock;
    private final ClockJumpDetector clockJumpDetector = new ClockJumpDetector();

    @Scheduled(every = "{paco.auth.cleanup.every}", concurrentExecution = Scheduled.ConcurrentExecution.SKIP)
    void purgeExpired() {
        String runId = idGenerator.newId(PrefixEnum.JOB_RUN);
        try (JobRun run = JobRun.start(runId)) {
            Instant now = clock.instant();
            if (clockJumpDetector.jumpedSinceLastRun(now)) {
                log.info("Auth cleanup skipped: first run since startup, or the wall clock moved");
                return;
            }

            authFacade.purgeExpired(now);
        }
    }
}
