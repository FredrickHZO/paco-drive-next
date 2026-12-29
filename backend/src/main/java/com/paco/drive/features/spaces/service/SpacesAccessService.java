package com.paco.drive.features.spaces.service;

import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.security.VerifiedSession;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.repository.SpaceRepository;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;

/**
 * Who may reach a space: its owner only, the admin included (spaces are private; the admin manages accounts, never
 * their content). The one place that decides it: every endpoint on a space or a node comes through here.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class SpacesAccessService {

    private final SpaceRepository spaceRepository;

    /** The caller's own space. */
    public SpaceEntity ownSpace(VerifiedSession caller) {
        SpaceEntity space = spaceRepository.findByOwnerId(caller.getAccountId());
        return space;
    }

    /**
     * The caller's own space, locked until the transaction ends. Adding or moving nodes takes it first, so those
     * changes run one at a time in a space: two of them can never pick the same free name.
     */
    public SpaceEntity lockOwnSpace(VerifiedSession caller) {
        SpaceEntity space = spaceRepository.lockByOwnerId(caller.getAccountId());
        return space;
    }

    /** The space, if it is the caller's; any other space, and one that does not exist, is NOT_FOUND alike. */
    public SpaceEntity requireAccessible(String spaceId, VerifiedSession caller) {
        SpaceEntity space = spaceRepository.findById(spaceId);
        if (space == null || !isOwnSpace(space, caller)) {
            throw new PacoException(ErrorCodeEnum.NOT_FOUND);
        }

        return space;
    }

    /** Whether the space is the caller's: the only space a caller can reach. */
    public boolean isOwnSpace(SpaceEntity space, VerifiedSession caller) {
        String ownerId = space.getOwner().getId();
        return ownerId.equals(caller.getAccountId());
    }
}
