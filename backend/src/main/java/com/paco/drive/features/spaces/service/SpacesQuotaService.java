package com.paco.drive.features.spaces.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.nodes.repository.NodeRepository;
import com.paco.drive.features.uploads.repository.UploadRepository;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.repository.SpaceRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class SpacesQuotaService {

    private final SpaceRepository spaceRepository;
    private final NodeRepository nodeRepository;
    private final UploadRepository uploadRepository;

    /** Every account has exactly one space. */
    public SpaceEntity findOwnedBy(AccountEntity account) {
        SpaceEntity space = spaceRepository.findByOwner(account);
        return space;
    }

    /** Files (trash included, overdue items excluded) plus the bytes reserved by incomplete uploads (contract). */
    public long usedBytes(SpaceEntity space, Instant now) {
        Map<String, Long> usedBytes = usedBytesBySpace(List.of(space), now);
        return usedBytes.get(space.getId());
    }

    /** The space of each account, by account ID, in one query. */
    public Map<String, SpaceEntity> findOwnedBy(List<AccountEntity> accounts) {
        List<SpaceEntity> spaces = spaceRepository.findByOwners(accounts);
        Map<String, SpaceEntity> spaceByOwnerId = new HashMap<>();
        for (SpaceEntity space : spaces) {
            spaceByOwnerId.put(space.getOwner().getId(), space);
        }

        return spaceByOwnerId;
    }

    /** Used bytes of each space, by space ID: one query for files, one for reservations. */
    public Map<String, Long> usedBytesBySpace(Collection<SpaceEntity> spaces, Instant now) {
        List<String> spaceIds = new ArrayList<>();
        for (SpaceEntity space : spaces) {
            spaceIds.add(space.getId());
        }

        Map<String, Long> fileBytes = nodeRepository.sumUsedBytesBySpace(spaceIds, now);
        Map<String, Long> reservedBytes = uploadRepository.sumReservedBytesBySpace(spaceIds, now);
        Map<String, Long> usedBytes = new HashMap<>();
        for (String spaceId : spaceIds) {
            long used = fileBytes.get(spaceId) + reservedBytes.get(spaceId);
            usedBytes.put(spaceId, used);
        }

        return usedBytes;
    }
}
