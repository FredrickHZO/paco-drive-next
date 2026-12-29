package com.paco.drive.features.uploads.mapper;

import com.paco.drive.common.api.ApiUrls;
import com.paco.drive.common.api.DtoPageResponse;
import com.paco.drive.common.pagination.Page;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.nodes.entity.NodeEntity;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.uploads.dto.response.DtoUploadResponse;
import com.paco.drive.features.uploads.entity.UploadEntity;
import com.paco.drive.features.uploads.enums.UploadStateEnum;
import com.paco.drive.features.uploads.model.StartedUpload;
import com.paco.drive.features.uploads.model.UploadRequest;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;

/**
 * Builds the objects of the uploads feature.
 */
@ApplicationScoped
@RequiredArgsConstructor
public class UploadsMapper {

    private final ApiUrls apiUrls;

    public UploadRequest toUploadRequest(
        long length,
        String metadata,
        String filename,
        String parentId,
        String filetype,
        Long lastModified,
        String sha256
    ) {
        UploadRequest request = new UploadRequest();
        request.setLength(length);
        request.setMetadata(metadata);
        request.setFilename(filename);
        request.setParentId(parentId);
        request.setFiletype(filetype);
        request.setLastModified(lastModified);
        request.setSha256(sha256);
        return request;
    }

    public UploadEntity toUploadEntity(
        String id,
        UploadRequest request,
        AccountEntity account,
        SpaceEntity space,
        NodeEntity parent,
        Instant now,
        Instant expiresAt
    ) {
        UploadEntity upload = new UploadEntity();
        upload.setId(id);
        upload.setAccount(account);
        upload.setSpace(space);
        upload.setParentId(parent.getId());
        upload.setFilename(request.getFilename());
        upload.setFiletype(request.getFiletype());
        upload.setLastModified(request.getLastModified());
        upload.setSha256(request.getSha256());
        upload.setMetadata(request.getMetadata());
        upload.setLength(request.getLength());
        upload.setOffset(0L);
        upload.setState(UploadStateEnum.RECEIVING);
        upload.setCreatedAt(now);
        upload.setExpiresAt(expiresAt);
        return upload;
    }

    public StartedUpload toStartedUpload(UploadEntity upload) {
        String url = toUploadUrl(upload);
        StartedUpload started = new StartedUpload();
        started.setUrl(url);
        started.setExpiresAt(upload.getExpiresAt());
        return started;
    }

    /** The upload's absolute tus URL, for Location and the url field. */
    public String toUploadUrl(UploadEntity upload) {
        return apiUrls.absolute("/uploads/" + upload.getId());
    }

    public DtoPageResponse<DtoUploadResponse> toUploadPageResponse(Page<UploadEntity> page, String nextCursor) {
        List<DtoUploadResponse> items = new ArrayList<>();
        for (UploadEntity upload : page.getItems()) {
            DtoUploadResponse item = toUploadResponse(upload);
            items.add(item);
        }

        DtoPageResponse<DtoUploadResponse> response = new DtoPageResponse<>();
        response.setItems(items);
        response.setNextCursor(nextCursor);
        return response;
    }

    private DtoUploadResponse toUploadResponse(UploadEntity upload) {
        String url = toUploadUrl(upload);
        DtoUploadResponse response = new DtoUploadResponse();
        response.setId(upload.getId());
        response.setUrl(url);
        response.setFilename(upload.getFilename());
        response.setParentId(upload.getParentId());
        response.setOffset(upload.getOffset());
        response.setLength(upload.getLength());
        response.setCreatedAt(upload.getCreatedAt());
        response.setExpiresAt(upload.getExpiresAt());
        response.setLastModified(upload.getLastModified());
        response.setFiletype(upload.getFiletype());
        response.setSha256(upload.getSha256());
        return response;
    }
}
