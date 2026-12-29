package com.paco.drive.features.uploads.service;

import com.paco.drive.common.config.StorageConfig;
import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.error.QuotaExceededPacoException;
import com.paco.drive.common.error.StorageUnavailablePacoException;
import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.id.PrefixEnum;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.server.config.ServerConfig;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.service.SpacesQuotaService;
import com.paco.drive.features.uploads.config.UploadsConfig;
import com.paco.drive.features.uploads.entity.UploadEntity;
import com.paco.drive.features.uploads.error.FileTooLargePacoException;
import com.paco.drive.features.uploads.mapper.UploadsMapper;
import com.paco.drive.features.uploads.model.UploadRequest;
import com.paco.drive.features.uploads.repository.UploadRepository;
import com.paco.drive.infrastructure.storage.IFileStorage;
import com.paco.drive.infrastructure.storage.StorageStatus;
import jakarta.enterprise.context.ApplicationScoped;
import java.io.IOException;
import java.time.Instant;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;

/**
 * Starts uploads. The checks after the destination run under the space lock the caller already holds, so two uploads
 * can never both pass the quota check.
 */
@Logged
@JBossLog
@ApplicationScoped
@RequiredArgsConstructor
public class UploadsCreationService {

    private final UploadRepository uploadRepository;
    private final SpacesQuotaService spacesQuotaService;
    private final IFileStorage fileStorage;
    private final StorageStatus storageStatus;
    private final StorageConfig storageConfig;
    private final ServerConfig serverConfig;
    private final UploadsConfig uploadsConfig;
    private final UploadsMapper uploadsMapper;
    private final IdGenerator idGenerator;

    /** FILE_TOO_LARGE, before the destination is looked up (contract order). */
    public void requireAcceptedSize(UploadRequest request) {
        long maxSizeBytes = serverConfig.getMaxFileSizeBytes();
        if (request.getLength() > maxSizeBytes) {
            throw new FileTooLargePacoException(maxSizeBytes);
        }
    }

    /**
     * Quota, then storage, then disk (contract order), then the upload row: the whole length is reserved in the quota
     * and on the disk from now until the upload ends.
     */
    public UploadEntity start(UploadRequest request, AccountEntity account, SpaceEntity space, NodeEntity parent, Instant now) {
        requireQuota(request, account, space, now);
        requireStorage(request, now);

        String id = idGenerator.newId(PrefixEnum.UPLOAD);
        Instant expiresAt = now.plus(uploadsConfig.getExpiry());
        UploadEntity upload = uploadsMapper.toUploadEntity(id, request, account, space, parent, now, expiresAt);
        uploadRepository.persist(upload);
        log.debugf("Upload %s started: %d bytes reserved", id, request.getLength());
        return upload;
    }

    // An empty file always fits, even over quota; the admin has no quota.
    private void requireQuota(UploadRequest request, AccountEntity account, SpaceEntity space, Instant now) {
        Long quotaBytes = account.getQuotaBytes();
        if (quotaBytes == null || request.getLength() == 0) {
            return;
        }

        long usedBytes = spacesQuotaService.usedBytes(space, now);
        if (usedBytes + request.getLength() > quotaBytes) {
            throw new QuotaExceededPacoException(quotaBytes, usedBytes, request.getLength());
        }
    }

    // The disk is one for every account: free space minus what other uploads have still to receive must cover this one.
    private void requireStorage(UploadRequest request, Instant now) {
        long retryAfterSeconds = storageConfig.getProbeEvery().toSeconds();
        if (!storageStatus.isAvailable()) {
            throw new StorageUnavailablePacoException(retryAfterSeconds);
        }

        long freeBytes;
        try {
            freeBytes = fileStorage.freeBytes();
        } catch (IOException unreadable) {
            throw new StorageUnavailablePacoException(retryAfterSeconds);
        }

        long reservedBytes = uploadRepository.sumDiskReservedBytes(now);
        if (freeBytes - reservedBytes < request.getLength()) {
            throw new PacoException(ErrorCodeEnum.STORAGE_FULL);
        }
    }
}
