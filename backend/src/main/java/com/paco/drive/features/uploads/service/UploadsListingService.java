package com.paco.drive.features.uploads.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.pagination.Page;
import com.paco.drive.common.pagination.PageCursorCodec;
import com.paco.drive.common.pagination.PageLimit;
import com.paco.drive.common.pagination.PageMapper;
import com.paco.drive.features.uploads.entity.UploadEntity;
import com.paco.drive.features.uploads.repository.UploadRepository;
import jakarta.enterprise.context.ApplicationScoped;
import java.time.Instant;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import lombok.RequiredArgsConstructor;

/**
 * The caller's incomplete uploads, newest first, a page at a time.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class UploadsListingService {

    private static final String UPLOADS_LIST = "uploads";
    private static final Map<String, String> NO_FILTERS = Map.of();
    private static final String CREATED_AT = "createdAt";
    private static final String ID = "id";

    private final UploadRepository uploadRepository;
    private final PageCursorCodec pageCursorCodec;
    private final PageMapper pageMapper;

    public Page<UploadEntity> listIncomplete(String accountId, String cursor, int limit, Instant now) {
        Optional<Map<String, String>> position = pageCursorCodec.decode(cursor, UPLOADS_LIST, NO_FILTERS, now);
        int size = PageLimit.fetchSize(limit);
        List<UploadEntity> uploads;
        if (position.isEmpty()) {
            uploads = uploadRepository.findIncompleteFirstPage(accountId, now, size);
        } else {
            Instant afterCreatedAt = createdAtOf(position.get());
            String afterId = pageCursorCodec.requireValue(position.get(), ID);
            uploads = uploadRepository.findIncompletePageAfter(accountId, now, afterCreatedAt, afterId, size);
        }

        Page<UploadEntity> page = pageMapper.toPage(uploads, limit);
        return page;
    }

    /** The cursor of the page after this one, or null when it is the last. */
    public String nextCursor(Page<UploadEntity> page, Instant now) {
        if (!page.isMore()) {
            return null;
        }

        UploadEntity last = page.getItems().getLast();
        Map<String, String> after = Map.of(CREATED_AT, last.getCreatedAt().toString(), ID, last.getId());
        String cursor = pageCursorCodec.encode(UPLOADS_LIST, NO_FILTERS, after, now);
        return cursor;
    }

    // A time that does not parse is a damaged cursor.
    private Instant createdAtOf(Map<String, String> position) {
        String createdAt = pageCursorCodec.requireValue(position, CREATED_AT);
        try {
            return Instant.parse(createdAt);
        } catch (DateTimeParseException damaged) {
            throw PageCursorCodec.invalidCursor();
        }
    }
}
