-- V2: the login's deviceName on sessions, and the allowed end causes (docs/implementation/database.md).
-- Hand-written. Never edit after it has run anywhere: add V3__... instead.

ALTER TABLE sessions ADD COLUMN device_name TEXT;

ALTER TABLE sessions
    ADD CONSTRAINT sessions_end_cause_check CHECK (end_cause IN ('LOGGED_OUT', 'PASSWORD_CHANGED', 'PASSWORD_RESET','ACCOUNT_DISABLED', 'ACCOUNT_DELETED', 'TOKEN_REUSED'));
