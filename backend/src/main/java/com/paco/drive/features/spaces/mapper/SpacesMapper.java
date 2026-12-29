package com.paco.drive.features.spaces.mapper;

import com.paco.drive.common.api.DtoListResponse;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.spaces.dto.response.DtoSpaceResponse;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import jakarta.enterprise.context.ApplicationScoped;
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
