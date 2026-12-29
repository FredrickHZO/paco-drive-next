package com.paco.drive.features.uploads.tus;

import com.paco.drive.common.api.HeaderNames;
import com.paco.drive.common.api.TusProtocol;
import jakarta.ws.rs.core.Response;

/**
 * tus responses that have no JSON body.
 */
public final class TusResponses {

    /** The tus extensions this server supports (contract); creation-with-upload and concatenation are not among them. */
    private static final String EXTENSIONS = "creation,termination,expiration,checksum";

    /** Algorithms accepted in Upload-Checksum: sha1 because tus requires it, sha256 too. */
    private static final String CHECKSUM_ALGORITHMS = "sha1,sha256";

    private TusResponses() {}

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
