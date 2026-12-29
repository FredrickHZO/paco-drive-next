-- V4: the natural order of names (contract, sort=name): the Unicode root collation, case- and accent-insensitive
-- (ks-level1), with digit sequences compared by value (kn-true): "Foto 2" before "Foto 10", "alfa" before "Zeta".
CREATE COLLATION PACO_NATURAL (PROVIDER = ICU, LOCALE = 'und-u-kn-true-ks-level1', DETERMINISTIC = FALSE);

-- A folder's listing, in that order, ties broken by node ID; trash items are not listed.
CREATE INDEX NODES_CHILDREN_BY_NAME ON NODES (PARENT_ID, NAME COLLATE PACO_NATURAL, ID) WHERE TRASHED_AT IS NULL;
