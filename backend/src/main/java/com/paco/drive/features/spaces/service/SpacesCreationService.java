package com.paco.drive.features.spaces.service;

import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.id.PrefixEnum;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.naming.NodeNames;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.repository.NodeRepository;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.mapper.SpacesMapper;
import com.paco.drive.features.spaces.repository.SpaceRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class SpacesCreationService {

    private final SpaceRepository spaceRepository;
    private final NodeRepository nodeRepository;
    private final IdGenerator idGenerator;
    private final SpacesMapper spacesMapper;

    /**
     * The new account's space and its root folder, named after the account's display name. Space first: its foreign
     * key to the root folder is checked at commit (V1), while the folder's key to the space is checked at once.
     */
    public SpaceEntity createFor(AccountEntity account, Instant now) {
        String spaceId = idGenerator.newId(PrefixEnum.SPACE);
        String rootFolderId = idGenerator.newId(PrefixEnum.NODE);
        String etag = idGenerator.newId(PrefixEnum.ETAG);
        String nameKey = NodeNames.collisionKey(account.getDisplayName());

        SpaceEntity space = spacesMapper.toSpaceEntity(spaceId, account, rootFolderId);
        spaceRepository.persist(space);

        NodeEntity rootFolder = spacesMapper.toRootFolder(rootFolderId, space, account.getDisplayName(), nameKey, etag, now);
        nodeRepository.persist(rootFolder);
        return space;
    }
}
