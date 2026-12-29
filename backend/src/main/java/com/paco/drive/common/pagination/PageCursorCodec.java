package com.paco.drive.common.pagination;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.paco.drive.common.config.PaginationConfig;
import com.paco.drive.common.enums.FieldRuleEnum;
import com.paco.drive.common.error.PacoException;
import jakarta.enterprise.context.ApplicationScoped;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;
import java.util.Map;
import java.util.Optional;
import lombok.Data;
import lombok.RequiredArgsConstructor;

/**
 * Cursors of paginated lists (contract): a bookmark "after this item", opaque to the client. Inside, base64url JSON:
 * which list it belongs to, that list's filters, the sort key values of the last item, and when it was issued.
 * Not signed: a client that edits its cursor only moves its own position inside a list it may already read, and the
 * values reach queries as bind parameters only. Unreadable, expired, too long or from another list: invalidCursor.
 */
@ApplicationScoped
@RequiredArgsConstructor
public class PageCursorCodec {

    private static final int MAX_LENGTH = 1024;
    private static final String FIELD = "query.cursor";

    private final ObjectMapper objectMapper;
    private final PaginationConfig paginationConfig;

    /** What a cursor holds, as JSON. Only this codec builds and reads it. */
    @Data
    private static class Content {

        private String list;
        private Map<String, String> filters;
        private Map<String, String> after;
        private long issuedAt;
    }

    /**
     * The cursor of the page after the one whose last item has these sort key values.
     *
     * @param list    which list, for example {@code admin.users}: a cursor of one list is refused by every other
     * @param filters the request's filters; a cursor is refused when they differ
     * @param after   the last item's sort key values, by name
     */
    public String encode(String list, Map<String, String> filters, Map<String, String> after, Instant now) {
        Content content = new Content();
        content.setList(list);
        content.setFilters(filters);
        content.setAfter(after);
        content.setIssuedAt(now.getEpochSecond());

        try {
            byte[] json = objectMapper.writeValueAsBytes(content);
            return Base64.getUrlEncoder().withoutPadding().encodeToString(json);
        } catch (JsonProcessingException exception) {
            // A record of strings and a number always serialises.
            throw new IllegalStateException("cursor not serialisable", exception);
        }
    }

    /** The sort key values to continue after; empty for the first page (no cursor sent). */
    public Optional<Map<String, String>> decode(String cursor, String list, Map<String, String> filters, Instant now) {
        if (cursor == null) {
            return Optional.empty();
        }

        if (cursor.length() > MAX_LENGTH) {
            throw invalidCursor();
        }

        Content content = read(cursor);
        boolean sameRequest = list.equals(content.getList()) && filters.equals(content.getFilters());
        Instant issuedAt = Instant.ofEpochSecond(content.getIssuedAt());
        Instant expiresAt = issuedAt.plus(paginationConfig.getCursorLifetime());
        if (!sameRequest || content.getAfter() == null || !now.isBefore(expiresAt)) {
            throw invalidCursor();
        }

        return Optional.of(content.getAfter());
    }

    /** One sort key value of a decoded cursor; a cursor without it is invalidCursor. */
    public String requireValue(Map<String, String> after, String key) {
        String value = after.get(key);
        if (value == null) {
            throw invalidCursor();
        }

        return value;
    }

    private Content read(String cursor) {
        try {
            byte[] cursorBytes = cursor.getBytes(StandardCharsets.US_ASCII);
            byte[] json = Base64.getUrlDecoder().decode(cursorBytes);
            Content content = objectMapper.readValue(json, Content.class);
            if (content.getList() == null || content.getFilters() == null) {
                throw invalidCursor();
            }

            return content;
        } catch (IllegalArgumentException | IOException unreadable) {
            throw invalidCursor();
        }
    }

    /** For a decoded cursor whose content its list does not accept. */
    public static PacoException invalidCursor() {
        return PacoException.invalidField(FIELD, FieldRuleEnum.INVALID_CURSOR, "invalid cursor");
    }
}
