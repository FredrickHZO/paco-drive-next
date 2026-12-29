package com.paco.drive.features.admin.mapper;

import com.paco.drive.features.admin.dto.response.DtoUserResponse;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.me.mapper.MeMapper;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;

/**
 * Builds the responses of the admin feature.
 */
@ApplicationScoped
@RequiredArgsConstructor
public class AdminMapper {

    private final MeMapper meMapper;

    public DtoUserResponse toUserResponse(AccountEntity account, SpaceEntity space, long usedBytes) {
        DtoUserResponse response = new DtoUserResponse();
        meMapper.fillAccountFields(response, account, space, usedBytes);
        response.setDisabled(account.getDisabled());
        response.setCreatedAt(account.getCreatedAt());
        response.setLastLoginAt(account.getLastLoginAt());
        return response;
    }
}
