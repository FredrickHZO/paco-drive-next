package com.paco.drive.features.uploads.tus;

import com.paco.drive.common.api.HeaderNames;
import com.paco.drive.common.api.TusProtocol;
import com.paco.drive.features.uploads.model.StartedUpload;
import jakarta.ws.rs.core.HttpHeaders;
import jakarta.ws.rs.core.Response;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;

/**
 * tus responses that have no JSON body.
 */
public final class TusResponses {

    /** The tus extensions this server supports (contract); creation-with-upload and concatenation are not among them. */
    private static final String EXTENSIONS = "creation,termination,expiration,checksum";

    /** Algorithms accepted in Upload-Checksum: sha1 because tus requires it, sha256 too. */
    private static final String CHECKSUM_ALGORITHMS = "sha1,sha256";

    /** Upload-Expires is an RFC 9110 HTTP-date (contract): "Tue, 29 Dec 2026 17:00:00 GMT". */
    private static final DateTimeFormatter HTTP_DATE = DateTimeFormatter.RFC_1123_DATE_TIME.withZone(ZoneOffset.UTC);

    private TusResponses() {}

    /** POST /uploads: 201 with the upload's URL and when it expires. */
    public static Response created(StartedUpload started) {
        String expires = HTTP_DATE.format(started.getExpiresAt());
        return Response
            .status(Response.Status.CREATED)
            .header(HttpHeaders.LOCATION, started.getUrl())
            .header(HeaderNames.UPLOAD_EXPIRES, expires)
            .build();
    }

    /** OPTIONS /uploads: 204 with what the server supports. */
    public static Response discovery(long maxFileSizeBytes) {
        return Response
            .noContent()
            .header(HeaderNames.TUS_VERSION, TusProtocol.VERSION)
            .header(HeaderNames.TUS_EXTENSION, EXTENSIONS)
            .header(HeaderNames.TUS_MAX_SIZE, maxFileSizeBytes)
            .header(HeaderNames.TUS_CHECKSUM_ALGORITHM, CHECKSUM_ALGORITHMS)
            .build();
    }
}
