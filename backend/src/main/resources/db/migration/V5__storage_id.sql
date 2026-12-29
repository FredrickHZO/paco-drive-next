-- V5: the identity of the storage disk. Written once, at the first start of an installation, together with the
-- sentinel file .paco-storage in the storage root; afterwards the disk is used only while its sentinel holds this ID.
ALTER TABLE SETTINGS ADD COLUMN STORAGE_ID TEXT;
