package com.paco.drive.features.uploads.enums;

/**
 * Where an upload is. RECEIVING and FINISHING are incomplete: they reserve quota and disk, and GET /uploads lists them.
 * The others are ended, and answer UPLOAD_GONE for 24 hours.
 */
public enum UploadStateEnum {

    /** Bytes are arriving. */
    RECEIVING,

    /** Every byte arrived; the node is being created. Complete only once its node is committed. */
    FINISHING,

    COMPLETED,
    EXPIRED,
    CANCELLED,

    /** The content did not match the declared sha256. */
    DISCARDED
}
