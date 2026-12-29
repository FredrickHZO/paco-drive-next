package com.paco.drive.features.spaces.mapper;

import com.paco.drive.common.api.DtoListResponse;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.spaces.dto.response.DtoSpaceResponse;
import com.paco.drive.features.nodes.enums.NodeTypeEnum;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import java.util.List;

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
        rootFolder.setType(NodeTypeEnum.FOLDER);
        rootFolder.setName(name);
        rootFolder.setNameKey(nameKey);
        rootFolder.setEtag(etag);
        rootFolder.setCreatedAt(now);
        rootFolder.setModifiedAt(now);
        return rootFolder;
    }

    public DtoSpaceResponse toSpaceResponse(SpaceEntity space, long usedBytes) {
        AccountEntity owner = space.getOwner();

        DtoSpaceResponse response = new DtoSpaceResponse();
        response.setId(space.getId());
        response.setOwnerId(owner.getId());
        response.setOwnerDisplayName(owner.getDisplayName());
        response.setRootFolderId(space.getRootFolderId());
        response.setQuotaBytes(owner.getQuotaBytes());
        response.setUsedBytes(usedBytes);
        return response;
    }

    public DtoListResponse<DtoSpaceResponse> toSpaceListResponse(List<DtoSpaceResponse> spaces) {
        DtoListResponse<DtoSpaceResponse> response = new DtoListResponse<>();
        response.setItems(spaces);
        return response;
    }
}
