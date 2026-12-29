package com.paco.drive.features.spaces.mapper;

import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.nodes.enums.NodeType;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;

/**
 * Builds the objects of the spaces feature.
 */
@ApplicationScoped
public class SpacesMapper {

    public SpaceEntity toSpaceEntity(String id, AccountEntity owner, String rootFolderId) {
        SpaceEntity space = new SpaceEntity();
        space.setId(id);
        space.setOwner(owner);
        space.setRootFolderId(rootFolderId);
        return space;
    }

    /** The folder at the top of a space: no parent, named after the owner's display name. */
    public NodeEntity toRootFolder(String id, SpaceEntity space, String name, String nameKey, String etag, Instant now) {
        NodeEntity rootFolder = new NodeEntity();
        rootFolder.setId(id);
        rootFolder.setSpace(space);
        rootFolder.setType(NodeType.FOLDER);
        rootFolder.setName(name);
        rootFolder.setNameKey(nameKey);
        rootFolder.setEtag(etag);
        rootFolder.setCreatedAt(now);
        rootFolder.setModifiedAt(now);
        return rootFolder;
    }
}
