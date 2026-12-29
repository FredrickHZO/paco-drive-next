package com.paco.drive.features.spaces.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.nodes.repository.NodeRepository;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.repository.SpaceRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class SpacesQuotaService {

    private final SpaceRepository spaceRepository;
    private final NodeRepository nodeRepository;

    /** Every account has exactly one space. */
    public SpaceEntity findOwnedBy(AccountEntity account) {
        SpaceEntity space = spaceRepository.findByOwner(account);
        return space;
    }

    // shortcut: bytes reserved by in-progress uploads are not added yet, the uploads table does not exist; add them with the uploads slice.
    public long usedBytes(SpaceEntity space, Instant now) {
        long usedBytes = nodeRepository.sumUsedBytes(space.getId(), now);
        return usedBytes;
    }
}
