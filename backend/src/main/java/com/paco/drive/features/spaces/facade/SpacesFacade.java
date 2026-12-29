package com.paco.drive.features.spaces.facade;

import com.paco.drive.common.api.DtoListResponse;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.security.CurrentSession;
import com.paco.drive.common.security.VerifiedSession;
import com.paco.drive.features.spaces.dto.response.DtoSpaceResponse;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.mapper.SpacesMapper;
import com.paco.drive.features.spaces.service.SpacesAccessService;
import com.paco.drive.features.spaces.service.SpacesQuotaService;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import java.time.Clock;
import java.time.Instant;
import java.util.List;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class SpacesFacade {

    private final CurrentSession currentSession;
    private final SpacesAccessService spacesAccessService;
    private final SpacesQuotaService spacesQuotaService;
    private final SpacesMapper spacesMapper;
    private final Clock clock;

    /** The spaces the caller can reach: their own, the admin included. */
    @Transactional
    public DtoListResponse<DtoSpaceResponse> listSpaces() {
        Instant now = clock.instant();
        VerifiedSession caller = currentSession.getVerifiedSession();
        SpaceEntity space = spacesAccessService.ownSpace(caller);
        long usedBytes = spacesQuotaService.usedBytes(space, now);

        DtoSpaceResponse item = spacesMapper.toSpaceResponse(space, usedBytes);
        DtoListResponse<DtoSpaceResponse> response = spacesMapper.toSpaceListResponse(List.of(item));
        return response;
    }

    @Transactional
    public DtoSpaceResponse getSpace(String spaceId) {
        Instant now = clock.instant();
        VerifiedSession caller = currentSession.getVerifiedSession();
        SpaceEntity space = spacesAccessService.requireAccessible(spaceId, caller);
        long usedBytes = spacesQuotaService.usedBytes(space, now);

        DtoSpaceResponse response = spacesMapper.toSpaceResponse(space, usedBytes);
        return response;
    }
}
