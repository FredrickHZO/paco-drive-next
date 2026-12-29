package com.paco.drive.features.spaces.service;

import com.paco.drive.common.id.IdGenerator;
import com.paco.drive.common.id.PrefixEnum;
import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.naming.NodeNames;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.repository.NodeRepository;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.spaces.repository.SpaceRepository;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;

/**
 * The root folder carries its owner's display name and is renamed with it. A root folder has no siblings, so the new
 * name cannot collide. Like every rename it gets a new etag; its own modifiedAt does not change.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class SpacesRootFolderService {

    private final SpaceRepository spaceRepository;
    private final NodeRepository nodeRepository;
    private final IdGenerator idGenerator;

    public void renameAfterOwner(AccountEntity account) {
        SpaceEntity space = spaceRepository.findByOwner(account);
        NodeEntity rootFolder = nodeRepository.findById(space.getRootFolderId());
        String nameKey = NodeNames.collisionKey(account.getDisplayName());
        String etag = idGenerator.newId(PrefixEnum.ETAG);

        rootFolder.setName(account.getDisplayName());
        rootFolder.setNameKey(nameKey);
        rootFolder.setEtag(etag);
        nodeRepository.persist(rootFolder);
    }
}
