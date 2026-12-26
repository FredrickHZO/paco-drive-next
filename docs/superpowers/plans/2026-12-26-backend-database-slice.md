# Backend database slice Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Run PostgreSQL in Docker for development, create the V1 schema with a hand-written Flyway migration, and
map it with JPA entities, so the next slices (auth, nodes, trash) can store data.

**Architecture:** PostgreSQL in a `docker-compose` service with a fixed port (pgAdmin connects to it). Flyway applies
`V1__init.sql` at startup; Hibernate never creates tables and only validates that the entities match them. Each
entity lives in the feature that owns its table.

**Tech Stack:** PostgreSQL 18 (official Docker image; not 19, which Flyway is not yet verified with: owner's choice), Quarkus 3.40.2.1 (`quarkus-hibernate-orm-panache`,
`quarkus-jdbc-postgresql`, `quarkus-flyway`), Lombok, Docker Desktop.

**Spec:** `docs/implementation/database.md` (the schema, approved by the owner) and
`docs/implementation/backend-architecture.md` (structure, Lombok and naming rules).

## Global Constraints

- **Prerequisite:** Docker Desktop installed on the dev machine (the owner installs it on 2026-12-26). No local
  PostgreSQL or `psql` is needed.
- **No code generators**: the migration SQL and the entities are written by hand. Lombok only.
- **No tests.** Verification is: the app starts, Flyway applies V1, Hibernate validation passes, pgAdmin shows the tables.
- **No commits** until the owner has reviewed the slice.
- Hibernate never creates or alters tables: schema management `validate` (entities are checked against the tables,
  nothing is changed).
- Entities: `@Getter @Setter` on the class, never `@Data`; suffix `Entity`; no Java records.
- Development database credentials live only in `docker-compose.yml` and the `%dev` profile; production values come
  from environment variables, never from a committed file.

## Review Focus

- **Circular reference between `spaces` and `nodes`** (a space points to its root folder, the root folder points to
  its space): the two foreign keys must allow creating a space and its root folder in one transaction.
- **Sibling-name uniqueness** must ignore nodes that are themselves trashed, and must not block two root folders
  (one per space, `parent_id` null).
- **Single admin:** a second account with role `admin` must be refused by the database, not only by code.
- **Hibernate validation** fails on any type mismatch between an entity field and its column (for example
  `bigint` vs `int`): read the startup error, fix the entity, never the migration.
- **Port 5432 already in use** on the dev machine: the compose port must be changed in one place and the `%dev`
  JDBC URL with it.

## Decisions taken in this plan (for the owner's review)

- **Relations (owner's choice): `@ManyToOne(fetch = FetchType.LAZY)` only, never `@OneToMany`.** Repositories use
  `join fetch` when the related object is needed. `entity.getParent().getId()` reads the foreign key without a query,
  so mapping IDs into DTOs never causes N+1.
- **Enums: `@Enumerated(EnumType.STRING)`** (owner's choice): the database stores `ADMIN`, `FILE`, `COOKIE`; no
  converters. Enums that appear in the API carry `@JsonValue` for the contract's lowercase values.
- **Each entity lives in the feature that owns its table:** `accounts` and `settings` → `admin`; `sessions` and
  `refresh_tokens` → `auth`; `spaces` → `spaces`; `nodes` → `nodes`. Other features use them through that feature's
  services.
- **No repositories yet:** nothing reads or writes data in this slice. Repositories are created by the slice that
  first uses them, as Panache repositories (`@ApplicationScoped` classes implementing
  `PanacheRepositoryBase<XxxEntity, String>`), owner's choice.

---

### Task 1: PostgreSQL in Docker and the datasource configuration

**Files:**
- Create: `docker-compose.yml` (repository root)
- Modify: `backend/pom.xml`
- Modify: `backend/src/main/resources/application.properties`

- [ ] **Step 1: Write `docker-compose.yml`:** one service `postgres`, image `postgres:<current major>` (pinned to the
  exact major available on Docker Hub on the day), `POSTGRES_DB=paco_drive`, `POSTGRES_USER=paco`,
  `POSTGRES_PASSWORD=paco` (development only, with a comment saying so), port `5432:5432`, a named volume
  `paco-drive-db` for the data, `restart: unless-stopped`.
- [ ] **Step 2: Add to `pom.xml`:** `quarkus-hibernate-orm-panache`, `quarkus-jdbc-postgresql`, `quarkus-flyway` (versions
  from the Quarkus BOM).
- [ ] **Step 3: Add to `application.properties`:**
  - `quarkus.datasource.db-kind=postgresql`
  - `%dev.quarkus.datasource.jdbc.url=jdbc:postgresql://localhost:5432/paco_drive`, `%dev` username and password
    `paco`; production gets URL, username and password from environment variables only.
  - `quarkus.datasource.devservices.enabled=false` (we run our own container with a fixed port).
  - `quarkus.flyway.migrate-at-start=true`
  - Hibernate schema management set to `validate` (use the property name the pinned Quarkus version documents).
- [ ] **Step 4: Verify:** `docker compose up -d` → `docker compose ps` shows `postgres` running.

### Task 2: The V1 migration

**Files:**
- Create: `backend/src/main/resources/db/migration/V1__init.sql`

- [ ] **Step 1: Write the six tables of `database.md`** (`accounts`, `spaces`, `nodes`, `sessions`,
  `refresh_tokens`, `settings`) with exactly its columns and types, `NOT NULL` on every column the document does not
  call nullable.
- [ ] **Step 2: Write the constraints:**
  - `accounts`: unique `username`; check `role in ('ADMIN','USER')`; check `can_read or can_write`; check
    `quota_bytes is not null or role = 'ADMIN'`; unique partial index on `role` where `role = 'ADMIN'`.
  - `nodes`: check `type in ('FILE','FOLDER')`; check that `size_bytes`, `mime_type`, `sha256`, `storage_key` are all
    set for files and all null for folders; unique index on `(parent_id, name_key)` where `trashed_at is null`; indexes
    on `space_id` and `parent_id`.
  - `spaces` ↔ `nodes`: `nodes.space_id` → `spaces.id` and `spaces.root_folder_id` → `nodes.id`, the second one
    `DEFERRABLE INITIALLY DEFERRED` and added with `ALTER TABLE` after `nodes` exists.
  - `sessions`: `account_id` → `accounts.id` `ON DELETE CASCADE`; check `transport in ('COOKIE','BODY')`; index on
    `account_id`.
  - `refresh_tokens`: `session_id` → `sessions.id` `ON DELETE CASCADE`; index on `session_id`.
  - `settings`: primary key `id smallint` with check `id = 1`; check `trash_retention_days between 1 and 365`; insert
    the single row `(1, 30)`.
- [ ] **Step 3: Verify:** reviewed against `database.md` column by column (the run happens in Task 4).

### Task 3: Entities

**Files:**
- Create: `backend/src/main/java/com/paco/drive/features/admin/entity/AccountEntity.java`
- Create: `backend/src/main/java/com/paco/drive/features/admin/entity/SettingsEntity.java`
- Create: `backend/src/main/java/com/paco/drive/features/auth/entity/SessionEntity.java`
- Create: `backend/src/main/java/com/paco/drive/features/auth/entity/RefreshTokenEntity.java`
- Create: `backend/src/main/java/com/paco/drive/features/spaces/entity/SpaceEntity.java`
- Create: `backend/src/main/java/com/paco/drive/features/nodes/entity/NodeEntity.java`
- Create: `backend/src/main/java/com/paco/drive/features/admin/enums/AccountRole.java` (`ADMIN`, `USER`)
- Create: `backend/src/main/java/com/paco/drive/features/auth/enums/RefreshTokenTransport.java` (`COOKIE`, `BODY`)
- Create: `backend/src/main/java/com/paco/drive/features/nodes/enums/NodeType.java` (`FILE`, `FOLDER`)

Each enum carries `@JsonValue` returning the contract's lowercase value (`admin`, `file`, `cookie`).

**Interfaces:**
- Produces: one entity per table, `@Entity @Table(name = "...")`, `@Getter @Setter`, a field per column with
  `@Column(name = "...")`, IDs as `String` with `@Id` (assigned by the application, no generator), timestamps as
  `java.time.Instant`, enums with `@Enumerated(EnumType.STRING)`. Foreign keys as `@ManyToOne(fetch = FetchType.LAZY)`
  with `@JoinColumn(name = "...")`: `NodeEntity.space`, `NodeEntity.parent`, `NodeEntity.trashedBy`,
  `NodeEntity.originalParent`, `SpaceEntity.owner`, `SpaceEntity.rootFolder`, `SessionEntity.account`,
  `RefreshTokenEntity.session`. No `@OneToMany` anywhere.

- [ ] **Step 1: Write the three enums.**
- [ ] **Step 2: Write the six entities**, one field per column of `database.md`.
- [ ] **Step 3: Verify:** `./mvnw compile` succeeds.

### Task 4: Run and stop for review

- [ ] **Step 1: Run** `docker compose up -d`, then `cd backend && ./mvnw quarkus:dev`.
- [ ] **Step 2: Verify the log:** Flyway reports one migration applied (`V1`), Hibernate validation passes, the app
  listens on 8080; `GET /api/v1/server` still answers as before.
- [ ] **Step 3: Verify the constraints by hand** in pgAdmin or `docker compose exec postgres psql -U paco paco_drive`:
  inserting a second `admin` account fails; inserting a folder with `size_bytes` fails; two live siblings with names
  that differ only in case (same `name_key`) fail.
- [ ] **Step 4: Restart the app:** Flyway applies nothing new (V1 already recorded).
- [ ] **Step 5: STOP.** Show the owner the migration, the entities, the startup log and the pgAdmin connection data
  (`localhost:5432`, database `paco_drive`, user `paco`). Do not commit.

## Not in this slice

Repositories, services and endpoints (auth is the next slice), uploads, archives, links and thumbnails tables, the
storage layout on disk.
