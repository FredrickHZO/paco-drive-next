package com.paco.drive.common.error;

import com.paco.drive.common.api.HeaderNames;
import com.paco.drive.common.enums.ErrorCodeEnum;

/**
 * STORAGE_UNAVAILABLE: the storage disk is not mounted, or is not this installation's. Always with Retry-After
 * (contract): the next probe may find it back.
 */
public class StorageUnavailablePacoException extends PacoException {

    public StorageUnavailablePacoException(long retryAfterSeconds) {
        super(ErrorCodeEnum.STORAGE_UNAVAILABLE);
        withResponseHeader(HeaderNames.RETRY_AFTER, String.valueOf(retryAfterSeconds));
    }
}
