package com.paco.drive.features.me.mapper;

import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.me.dto.response.DtoAccountResponse;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import jakarta.enterprise.context.ApplicationScoped;

/**
 * Builds the responses of the me feature.
 */
@ApplicationScoped
public class MeMapper {

    public DtoAccountResponse toAccountResponse(AccountEntity account, SpaceEntity space, long usedBytes) {
        DtoAccountResponse response = new DtoAccountResponse();
        fillAccountFields(response, account, space, usedBytes);
        return response;
    }

    /** The Account fields, also the first part of the admin's User response. */
    public void fillAccountFields(DtoAccountResponse response, AccountEntity account, SpaceEntity space, long usedBytes) {
        DtoAccountResponse.Permissions permissions = new DtoAccountResponse.Permissions();
        permissions.setRead(account.getCanRead());
        permissions.setWrite(account.getCanWrite());

        response.setId(account.getId());
        response.setUsername(account.getUsername());
        response.setDisplayName(account.getDisplayName());
        response.setRole(account.getRole());
        response.setPermissions(permissions);
        response.setQuotaBytes(account.getQuotaBytes());
        response.setUsedBytes(usedBytes);
        response.setSpaceId(space.getId());
    }
}
