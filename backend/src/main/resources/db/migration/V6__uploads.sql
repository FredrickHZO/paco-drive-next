-- V6: uploads (tus). One row per upload, kept after it ends so it can answer UPLOAD_GONE for 24 hours.
CREATE TABLE uploads (
    id             TEXT        PRIMARY KEY,
    account_id     TEXT        NOT NULL REFERENCES accounts (id) ON DELETE CASCADE,
    space_id       TEXT        NOT NULL REFERENCES spaces (id) ON DELETE CASCADE,
    -- The requested destination. No foreign key: the folder may be purged meanwhile (the file then goes to the root).
    parent_id      TEXT        NOT NULL,
    filename       TEXT        NOT NULL,
    filetype       TEXT,
    last_modified  BIGINT,
    sha256         TEXT,
    -- Upload-Metadata as received: HEAD echoes it.
    metadata       TEXT        NOT NULL,
    length         BIGINT      NOT NULL,
    upload_offset  BIGINT      NOT NULL,
    state          TEXT        NOT NULL,
    node_id        TEXT        REFERENCES nodes (id) ON DELETE SET NULL,
    created_at     TIMESTAMPTZ NOT NULL,
    last_write_at  TIMESTAMPTZ,
    expires_at     TIMESTAMPTZ,
    ended_at       TIMESTAMPTZ,

    CONSTRAINT uploads_state_check CHECK (state IN ('RECEIVING', 'FINISHING', 'COMPLETED', 'EXPIRED', 'CANCELLED', 'DISCARDED')),
    CONSTRAINT uploads_offset_check CHECK (upload_offset BETWEEN 0 AND length)
);

-- GET /uploads: an account's incomplete uploads, newest first.
CREATE INDEX uploads_incomplete_by_account ON uploads (account_id, created_at DESC, id DESC) WHERE state IN ('RECEIVING', 'FINISHING');

-- Quota and disk reservations.
CREATE INDEX uploads_incomplete_by_space ON uploads (space_id) WHERE state IN ('RECEIVING', 'FINISHING');
