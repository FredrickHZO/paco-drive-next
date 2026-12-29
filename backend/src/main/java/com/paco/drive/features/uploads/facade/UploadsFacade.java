package com.paco.drive.features.uploads.facade;

import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.pagination.Page;
import com.paco.drive.common.pagination.PageLimit;
import com.paco.drive.common.security.CurrentSession;
import com.paco.drive.common.security.VerifiedSession;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.me.service.MeAccountService;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.model.NodeChain;
import com.paco.drive.features.nodes.service.NodesAccessService;
import com.paco.drive.features.server.config.ServerConfig;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.service.SpacesAccessService;
import com.paco.drive.features.uploads.dto.response.DtoUploadResponse;
import com.paco.drive.features.uploads.entity.UploadEntity;
import com.paco.drive.features.uploads.mapper.UploadsMapper;
import com.paco.drive.features.uploads.model.StartedUpload;
import com.paco.drive.features.uploads.model.UploadRequest;
import com.paco.drive.features.uploads.service.UploadsCreationService;
import com.paco.drive.features.uploads.service.UploadsListingService;
import com.paco.drive.features.uploads.service.UploadsRequestService;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import java.time.Clock;
import java.time.Instant;
import lombok.RequiredArgsConstructor;

/**
 * The uploads endpoints (tus).
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class UploadsFacade {

    private final CurrentSession currentSession;
    private final UploadsRequestService uploadsRequestService;
    private final UploadsCreationService uploadsCreationService;
    private final UploadsListingService uploadsListingService;
    private final SpacesAccessService spacesAccessService;
    private final NodesAccessService nodesAccessService;
    private final MeAccountService meAccountService;
    private final UploadsMapper uploadsMapper;
    private final ServerConfig serverConfig;
    private final Clock clock;

    /** For OPTIONS /uploads: the largest file accepted (Tus-Max-Size), the same limit GET /server reports. */
    public long maxFileSizeBytes() {
        return serverConfig.getMaxFileSizeBytes();
    }

    /** tus POST: checks in the contract's order; from the destination on, under the caller's space lock. */
    @Transactional
    public StartedUpload startUpload(String concat, String deferLength, String length, String metadata) {
        Instant now = clock.instant();
        UploadRequest request = uploadsRequestService.read(concat, deferLength, length, metadata);
        uploadsCreationService.requireAcceptedSize(request);

        VerifiedSession caller = currentSession.getVerifiedSession();
        SpaceEntity space = spacesAccessService.lockOwnSpace(caller);
        NodeChain parentChain = nodesAccessService.requireDestinationFolder(request.getParentId(), caller);
        nodesAccessService.requireRoomForChild(parentChain);
        NodeEntity parent = parentChain.getNode();
        AccountEntity account = meAccountService.findCurrent(caller.getAccountId());
        UploadEntity upload = uploadsCreationService.start(request, account, space, parent, now);

        StartedUpload started = uploadsMapper.toStartedUpload(upload);
        return started;
    }

    @Transactional
    public DtoPageResponse<DtoUploadResponse> listUploads(String cursor, Integer limit) {
        Instant now = clock.instant();
        int pageLimit = PageLimit.require(limit);
        VerifiedSession caller = currentSession.getVerifiedSession();
        Page<UploadEntity> page = uploadsListingService.listIncomplete(caller.getAccountId(), cursor, pageLimit, now);
        String nextCursor = uploadsListingService.nextCursor(page, now);

        DtoPageResponse<DtoUploadResponse> response = uploadsMapper.toUploadPageResponse(page, nextCursor);
        return response;
    }
}
