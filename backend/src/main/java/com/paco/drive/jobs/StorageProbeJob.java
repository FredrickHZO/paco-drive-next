package com.paco.drive.jobs;

import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.id.PrefixEnum;
import com.paco.drive.common.logging.JobRun;
import com.paco.drive.features.admin.facade.AdminFacade;
import com.paco.drive.infrastructure.storage.StorageStatus;
import io.quarkus.runtime.StartupEvent;
import io.quarkus.scheduler.Scheduled;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.enterprise.event.Observes;
import java.time.Clock;
import java.time.Instant;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;

/**
 * Checks that the storage disk is mounted and is this installation's, at startup and then periodically, so a disk
 * that goes away (or comes back) while the server runs is noticed. Logs the state at startup and on every change.
 */
@JBossLog
@ApplicationScoped
@RequiredArgsConstructor
public class StorageProbeJob {

    private final AdminFacade adminFacade;
    private final StorageStatus storageStatus;
    private final IdGenerator idGenerator;
    private final Clock clock;

    void atStartup(@Observes StartupEvent startup) {
        probe();
    }

    @Scheduled(every = "{paco.storage.probe-every}", delayed = "{paco.storage.probe-every}", concurrentExecution = Scheduled.ConcurrentExecution.SKIP)
    void periodically() {
        probe();
    }

    private void probe() {
        String runId = idGenerator.newId(PrefixEnum.JOB_RUN);
        try (JobRun run = JobRun.start(runId)) {
            Instant now = clock.instant();
            boolean available = adminFacade.probeStorage();
            boolean changed = storageStatus.record(available, now);
            if (!changed) {
                return;
            }

            if (available) {
                log.info("Storage available");
            } else {
                log.warn("Storage unavailable: content operations answer STORAGE_UNAVAILABLE until it is back");
            }
        }
    }
}
