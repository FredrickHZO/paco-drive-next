-- V1: accounts, spaces, nodes, sessions, refresh tokens, settings (docs/implementation/database.md).
-- Hand-written. Never edit after it has run anywhere: add V2__... instead.

CREATE TABLE accounts (
    id            TEXT        PRIMARY KEY,
    username      TEXT        NOT NULL,
    display_name  TEXT        NOT NULL,
    role          TEXT        NOT NULL,
    can_read      BOOLEAN     NOT NULL,
    can_write     BOOLEAN     NOT NULL,
    quota_bytes   BIGINT,
    disabled      BOOLEAN     NOT NULL,
    password_hash TEXT        NOT NULL,
    signing_epoch INTEGER     NOT NULL,
    created_at    TIMESTAMPTZ NOT NULL,
    last_login_at TIMESTAMPTZ,

    CONSTRAINT accounts_username_unique UNIQUE (username),
    CONSTRAINT accounts_role_check CHECK (role IN ('ADMIN', 'USER')),
    CONSTRAINT accounts_permission_check CHECK (can_read OR can_write),
    CONSTRAINT accounts_quota_check CHECK (quota_bytes IS NOT NULL OR role = 'ADMIN')
);

-- One admin only: a second ADMIN row is refused by the database.
CREATE UNIQUE INDEX accounts_single_admin ON accounts (role) WHERE role = 'ADMIN';

CREATE TABLE spaces (
    id               TEXT PRIMARY KEY,
    owner_account_id TEXT NOT NULL,
    -- FK added below, after nodes exists.
    root_folder_id   TEXT NOT NULL,

    CONSTRAINT spaces_owner_unique UNIQUE (owner_account_id),
    CONSTRAINT spaces_owner_fk FOREIGN KEY (owner_account_id) REFERENCES accounts (id)
);

CREATE TABLE nodes (
    id                 TEXT        PRIMARY KEY,
    space_id           TEXT        NOT NULL,
    parent_id          TEXT,
    type               TEXT        NOT NULL,
    name               TEXT        NOT NULL,
    name_key           TEXT        NOT NULL,
    size_bytes         BIGINT,
    mime_type          TEXT,
    sha256             TEXT,
    storage_key        TEXT,
    etag               TEXT        NOT NULL,
    created_at         TIMESTAMPTZ NOT NULL,
    modified_at        TIMESTAMPTZ NOT NULL,
    trashed_at         TIMESTAMPTZ,
    trashed_by         TEXT,
    purge_at           TIMESTAMPTZ,
    original_parent_id TEXT,

    CONSTRAINT nodes_space_fk FOREIGN KEY (space_id) REFERENCES spaces (id),
    CONSTRAINT nodes_parent_fk FOREIGN KEY (parent_id) REFERENCES nodes (id),
    CONSTRAINT nodes_trashed_by_fk FOREIGN KEY (trashed_by) REFERENCES accounts (id),
    CONSTRAINT nodes_original_parent_fk FOREIGN KEY (original_parent_id) REFERENCES nodes (id),
    CONSTRAINT nodes_type_check CHECK (type IN ('FILE', 'FOLDER')),
    CONSTRAINT nodes_file_fields_check CHECK ((type = 'FILE' AND size_bytes IS NOT NULL AND mime_type IS NOT NULL AND sha256 IS NOT NULL AND storage_key IS NOT NULL)
        OR (type = 'FOLDER' AND size_bytes IS NULL AND mime_type IS NULL AND sha256 IS NULL AND storage_key IS NULL))
);

-- Sibling names are unique among live nodes; a trash item frees its name. Root folders (parent_id null) never
-- collide because nulls are distinct.
CREATE UNIQUE INDEX nodes_sibling_name_unique ON nodes (parent_id, name_key) WHERE trashed_at IS NULL;
CREATE INDEX nodes_space_id_idx ON nodes (space_id);
CREATE INDEX nodes_parent_id_idx ON nodes (parent_id);

-- A space and its root folder point at each other: checked at commit, so both rows go in one transaction.
ALTER TABLE spaces
ADD CONSTRAINT spaces_root_folder_fk 
    FOREIGN KEY (root_folder_id) 
    REFERENCES nodes (id)DEFERRABLE INITIALLY DEFERRED;

CREATE TABLE sessions (
    id                      TEXT        PRIMARY KEY,
    account_id              TEXT        NOT NULL,
    transport               TEXT        NOT NULL,
    current_token_encrypted TEXT,
    created_at              TIMESTAMPTZ NOT NULL,
    ended_at                TIMESTAMPTZ,
    end_cause               TEXT,

    CONSTRAINT sessions_account_fk FOREIGN KEY (account_id) REFERENCES accounts (id) ON DELETE CASCADE,
    CONSTRAINT sessions_transport_check CHECK (transport IN ('COOKIE', 'BODY'))
);

CREATE INDEX sessions_account_id_idx ON sessions (account_id);

CREATE TABLE refresh_tokens (
    token_hash TEXT        PRIMARY KEY,
    session_id TEXT        NOT NULL,
    issued_at  TIMESTAMPTZ NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    rotated_at TIMESTAMPTZ,

    CONSTRAINT refresh_tokens_session_fk FOREIGN KEY (session_id) REFERENCES sessions (id) ON DELETE CASCADE
);

CREATE INDEX refresh_tokens_session_id_idx ON refresh_tokens (session_id);

CREATE TABLE settings (
    id                   SMALLINT PRIMARY KEY,
    trash_retention_days INTEGER  NOT NULL,

    CONSTRAINT settings_single_row CHECK (id = 1),
    CONSTRAINT settings_trash_retention_check CHECK (trash_retention_days BETWEEN 1 AND 365)
);

INSERT INTO settings (id, trash_retention_days) VALUES (1, 30);
