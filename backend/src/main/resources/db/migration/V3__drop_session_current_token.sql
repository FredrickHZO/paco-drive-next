-- The refresh grace rotates again instead of returning a stored copy: no recoverable token is kept.
ALTER TABLE sessions DROP COLUMN current_token_encrypted;
