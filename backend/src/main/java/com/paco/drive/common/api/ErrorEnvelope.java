package com.paco.drive.common.api;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import java.util.List;
import lombok.Builder;
import lombok.Getter;

/**
 * The body of every error JSON response (contract {@code ErrorResponse}).
 * {@code errors} is present only for {@code VALIDATION_FAILED} and {@code UPLOAD_METADATA_INVALID};
 * {@code details} only for the reasons that carry facts.
 */
@Getter
@Builder
@JsonPropertyOrder({"code", "reason", "message", "requestId", "errors", "details"})
public class ErrorEnvelope {

    private final String code;
    private final String reason;
    private final String message;
    private final String requestId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private final List<FieldError> errors;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private final Details details;

    /**
     * The contract's {@code ErrorDetails}: facts specific to the reason. Only the fields that match the reason are
     * set; the others are not written. Each slice adds the fields its reasons need.
     */
    @Getter
    @Builder
    @JsonInclude(JsonInclude.Include.NON_NULL)
    public static class Details {

        /** {@code SESSION_REVOKED}: why the session ended ({@code loggedOut}, {@code tokenReused}, ...). */
        private final String cause;

        /**
         * {@code NOT_FOUND} on node operations (the missing node or destination), {@code NOT_A_FOLDER} when listing a
         * file, {@code ROOT_IMMUTABLE}.
         */
        private final String nodeId;

        /** {@code QUOTA_EXCEEDED}: the quota, the bytes used, and the bytes this request needed. */
        private final Quota quota;

        /** {@code NESTING_LIMIT_EXCEEDED}: the deepest level a node may have. */
        private final Integer maxNestingDepth;

        /** {@code FILE_TOO_LARGE} on creation: the largest file accepted. */
        private final Long maxSizeBytes;

        /** The folder refused as a destination: {@code NOT_A_FOLDER} when creating or moving into it, {@code INVALID_MOVE}. */
        private final String destinationId;
    }

    /** {@code details.quota}. */
    @Getter
    @Builder
    public static class Quota {

        private final long quotaBytes;
        private final long usedBytes;
        private final long requiredBytes;
    }
}
