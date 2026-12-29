# Backend implementation notes

Read these first:
- `PRODUCT.md`: what the product is and for whom.
- `docs/api/paco-drive.v1.openapi.yaml`: the contract, which is the source of truth for behaviour.

This file covers what the contract cannot say: why things are the way they are, non-obvious behaviour,
and traps. If this file and the contract disagree, the contract wins; fix this file.

The backend is Java + Quarkus with PostgreSQL; how the code is organised is in `backend-architecture.md`. If this
file and `backend-architecture.md` disagree on structure, `backend-architecture.md` wins; on behaviour, the contract
wins.

## Ground rules

- **Contract first.** Never add, rename or change an endpoint, field or code in code only. Change the contract
  first, in the same change, and keep `x-paco-codes` and the catalog table in `info.description` in sync.
- **Reliability beats features.** A smaller drive that never loses a file beats a bigger one that might.
  When a trade-off is unclear, pick the option that cannot lose or corrupt data.
- **Users and attackers, not client developers.** The backend defends against what a user can break (through the app,
  by mistake or on purpose) and against attacks. A request only a buggy client can send gets whatever error the
  framework gives, with no code of ours, unless ignoring it would silently save wrong data (unknown fields, mismatched
  JSON types) or weaken security (tokens, signatures, HTTPS). Before writing a check, ask who can trigger it.
- **Phases** (`x-phase` on each operation): build phase 1 completely before starting phase 2.
- **The contract lists every error per operation.** Each operation's responses name exactly the reasons it can
  return. Returning a reason that is not listed for that operation is a bug, in the code or in the contract.

## Response envelope

- Build every JSON response through **one** helper, for example `ok(reason, data)` and
  `throw ApiError(reason, { details?, errors?, data? })`. `data` on an error is used only by `BATCH_FAILED`.
  The helper looks up `code` and the HTTP status from the catalog by `reason`.
  - Never write a code string or a status number by hand at a call site.
  - Write the catalog enum by hand from `x-paco-codes` (no code generators) and keep it in sync with the
    contract in the same change.
- `message` is English and meant for developers. Never put user data or secrets in it.
- An unexpected exception becomes `INTERNAL_ERROR` (500). Never leak stack traces or internals in the body;
  log them under the `requestId`.
- **`requestId`**: generate one per request and put it in the envelope. Also send it as `X-Request-Id` on
  **every** response: binary, tus, `HEAD` and errors included. Attach it to every log line of that request.
- **Single JSON success responses always use the envelope.** No `204` anywhere, except where tus mandates it
  (`OPTIONS /uploads`, and `PATCH` and `DELETE` on `/uploads/{uploadId}`). tus `POST` 201, binary downloads and all `HEAD`
  responses have no envelope.
- **Binary endpoints** stream raw bytes on success. Any error they raise **before the first byte** uses the
  JSON envelope. After the first byte, the only option is to abort the connection; clients detect that
  with `Content-Length` and `sha256` and resume with `Range`.
- **`HEAD` errors** have no body: send the status, `X-Request-Id` and `Paco-Reason: <reason>` (plus the tus headers
  on `/uploads/{uploadId}`).

## Requests

- **Order of checks** (the contract's conventions are authoritative): the HTTPS check first, then authentication (401) →
  rate limit (429) → permissions (403) → the request checks below → resource lookup and state (404, 409, ...).
  Checks that need the body or the looked-up resources come last (`INVALID_CREDENTIALS`, `ACCOUNT_DISABLED`, `CURRENT_PASSWORD_INVALID`,
  the archive same-space and entry-path-length rules, move targets). Exceptions: on tus requests (`POST /uploads`, and `HEAD`/`PATCH`/`DELETE` on `/uploads/{uploadId}`) the `Tus-Resumable` check comes first (after HTTPS); on `/auth/refresh`
  and `/auth/logout` the body is checked (400) before the refresh token is resolved; public link endpoints resolve the
  token (`NOT_FOUND`, `LINK_GONE`) before anything else except HTTPS and the shared per-IP limit, which every `/public/links/*` endpoint checks first. `SESSION_REVOKED` wins over
  `ACCESS_TOKEN_EXPIRED`. A wrong `Content-Type` (415) is decided while routing and may come before all of these.
- **Unknown inputs:** unknown body fields are `VALIDATION_FAILED`; unknown query parameters, headers and
  `Upload-Metadata` keys are ignored (`exp` and `sig` are reserved: endpoints that accept signed URLs validate them
  (`SIGNED_URL_INVALID`), other endpoints ignore them). Unknown paths and methods → `NOT_FOUND`. Honour tus's `X-HTTP-Method-Override` on `POST /uploads/{uploadId}`.
- **IDs of every kind are random and never reused**, not even after deletion (signed URLs are bound to IDs); never sequential.
- **`STORAGE_UNAVAILABLE`** only from operations that read or write file content (downloads, thumbnails and their
  `HEAD`, tus `POST`/`PATCH`, archive creation), always with `Retry-After`. Database-only operations never return it.
  Extend the expiry of incomplete uploads by the time storage was down.
- **`STORAGE_FULL`** (507) is the physical disk, not a quota. Reserve disk space for each upload at tus `POST` (free space
  minus outstanding reservations must cover `Upload-Length`), and refuse otherwise. tus `PATCH`, finishing and archive
  builds may still hit it. Never extend upload expiry while the disk is full.
- **HTTPS refusal is global** (400 `VALIDATION_FAILED`, rule `httpsRequired`) and is not listed per operation.
- **Phases:** operations above the advertised `phase` answer `NOT_FOUND`; `disposition=inline` is `attachment` before
  phase 3; `If-Match`/`ifMatch` are ignored entirely before phase 5.
- **Character limits** count Unicode code points after NFC. **Passwords** (account and link) are NFC-normalised, never
  trimmed, then hashed and compared.
- **CORS:** send no CORS headers. `/s/*` is served by the web app, not the API.
- **Usernames** of deleted accounts become free again; IDs never are.
- **Names are validated after NFC normalisation** (pattern and byte length): normalise before validating.
- **Concurrency:** check access when a request starts and let an already-streaming download finish. Serialise folder
  moves within a space (a per-space lock or SERIALIZABLE transactions), so two concurrent moves can never create a cycle.
- **`GET /server`** reports `apiVersion`, `phase` (the highest phase implemented), `maxFileSizeBytes`,
  `uploadChunkMaxBytes` (64 MiB by default) and `publicOrigin` (the configured origin for shared link URLs). Bump `phase` only when a phase is complete.
- **Request checks, in this order, before any work is done:**
  1. A JSON endpoint called with a body whose `Content-Type` is not `application/json` → 415
     `UNSUPPORTED_MEDIA_TYPE` (decided by the framework, `@Consumes`).
  2. A body that does not parse → 400 `MALFORMED_REQUEST`.
  3. A body, query or header that breaks the contract (missing field, unknown field, wrong type, out of range,
     unknown enum value, invalid cursor, invalid name, a rule an operation states) → 400 `VALIDATION_FAILED`,
     with one `errors[]` entry per invalid input, all reported in one response (so a form can mark every wrong field
     at once). Exception: an unknown body field is reported alone, at the first one found while reading the body; it
     is a client bug, never user input.
  - Validation is written by hand from the contract's schemas (no generated validators): Bean Validation on the
    request DTOs, plus custom validators for rules annotations cannot express (see `backend-architecture.md`). Request bodies have `additionalProperties: false`: unknown body fields are errors
    (unknown query parameters and headers are not; see above).
  - Exception: tus's `Tus-Resumable` header. Missing or wrong → 412 `TUS_VERSION_UNSUPPORTED` with
    `Tus-Version`, never `VALIDATION_FAILED`.
- **`errors[].rule`** is a stable key from the contract's `FieldError.rule` enum; set it on every entry (clients
  translate by `field` + `rule`).
- **Naming `errors[].field`:** a JSON Pointer for body fields (`/operations/1/name`), `query.<name>` for
  query parameters (`query.limit`), `header.<name>` for headers, `header.Upload-Metadata.<key>` for tus metadata keys.
- **Invalid IDs in the path** are not validation errors: an ID that does not exist (or is not yours) is `NOT_FOUND`.

## Auth and sessions

- **Check permissions on every request**, against the database:
  - `read`, `write`, the role, whether the account is disabled, and whether the session is still alive.
  - Never trust permission claims inside a token. The access token only identifies the session and user.
  - This is why the admin's changes apply immediately (except content a browser already cached through a signed URL,
    until that URL expires).
- **Ending a session ends its access tokens immediately.** Logout ends that session; changing your own password
  ends every other session; an admin reset, disabling or deleting the account ends all of them. Every later request
  with an access token of an ended session gets `SESSION_REVOKED`. Checking the session on every request (above)
  is what makes this cheap.
- **Other people's resources return `NOT_FOUND`, never a 403.** A user must not be able to learn that a node,
  space, upload, archive or link of someone else exists. There is deliberately no generic `FORBIDDEN` code
  (`PD-E-1006` is retired). 403 is only for the caller's own situation: `ACCOUNT_DISABLED`,
  `READ_PERMISSION_REQUIRED`, `WRITE_PERMISSION_REQUIRED`, `ADMIN_REQUIRED`, `CURRENT_PASSWORD_INVALID`.
- **Permissions:** every account has at least one of `read` and `write` (both `false` is a validation error).
  Listing and searching need either flag, so they never fail on permissions. The admin always has both.
- **Login:** look the username up after ASCII lowercasing only (a non-ASCII username never matches); for an unknown username, verify against a fixed dummy hash so timing reveals nothing. Return `ACCOUNT_DISABLED` only after the password is
  verified; otherwise `INVALID_CREDENTIALS`, so a response never reveals whether a username exists.
- **Disabled accounts:** end all their sessions (bearer tokens get `SESSION_REVOKED`) and bump their signing epoch
  (signed URLs get `SIGNED_URL_INVALID`).
- **`SESSION_REVOKED` carries `details.cause`** (`loggedOut`, `passwordChanged`, `passwordReset`, `accountDisabled`,
  `accountDeleted`, `tokenReused`, `expired`, `invalidToken`): record why each session ended.
- **Refresh tokens:**
  - Store only their hash. Each lasts 30 days from the login or refresh that issued it.
  - Each refresh issues a new one and invalidates the old one.
  - Presenting an already-rotated token revokes the **whole session** (`SESSION_REVOKED`, `cause: tokenReused`): it means the token was
    stolen. **Except** within 30 seconds of its rotation: then rotate **the session's current token** again (mark it
    rotated, issue a new pair), so the session always has exactly one valid refresh token and tabs that refresh within
    30 seconds of each other converge on the newest one; a response delivered after a newer one can leave the cookie on
    a rotated token, which counts as reuse once its grace has passed. No recoverable copy of a token is ever stored.
  - **Signing keys persist across restarts and upgrades.** A well-formed access token that cannot be verified gets
    `ACCESS_TOKEN_EXPIRED` (the client refreshes); only a missing or malformed access token gets `UNAUTHENTICATED`.
  - `lastLoginAt` changes only on login. Sessions have no absolute lifetime limit.
  - A malformed or unknown refresh token is `SESSION_REVOKED` with `cause: invalidToken`. Keep ended sessions (cause
    only) for 30 days so `cause` can be reported.
  - Cookie and body token both sent → use only the cookie and ignore the body token. A token sent through the other transport than the one fixed
    at login is treated as missing (`UNAUTHENTICATED`) and revokes nothing.
  - Logout accepts any token of the session, rotated or not, and never counts as reuse.
- **The `refreshTokenTransport` sent at login is fixed for the life of that session:**
  - `cookie`: `Set-Cookie: paco_refresh=...; Max-Age=<seconds until refreshTokenExpiresAt>; HttpOnly; Secure; SameSite=Strict; Path=/api/v1/auth`,
    and the refresh token is **absent** from the body. `/auth/refresh` and `/auth/logout` read only the cookie.
  - `body`: no cookie; the token is in the body and is sent back in the body.
  - Logout, and a refresh that fails with 401, clear the cookie (`Max-Age=0`).
- **Access token format:** `<sessionId>.<expiry in epoch seconds>.<HMAC-SHA256 of the first two parts, base64url>`,
  signed with `paco.auth.access-token-key`. Well-formed means it has that shape (a `ses_` ID, digits, 43 base64url
  characters); anything else is malformed (`UNAUTHENTICATED`).
- **Refresh token format:** `rt_` + 32 bytes from `SecureRandom` in base64url (43 characters), never from the ID
  generator (IDs are not secrets). `token_hash` is its SHA-256 in lowercase hex.
- **Access token:** about 15 minutes. An expired token must return `ACCESS_TOKEN_EXPIRED`, not a generic
  `UNAUTHENTICATED`, because clients refresh on that specific reason.
- **Passwords:** changing your own password ends all your **other** sessions; an admin reset ends all of them.
  The admin's own password can only be changed through `/me/password`, which needs the current one.
- **Hashing:** Argon2id (or bcrypt if Argon2id is unavailable) for account passwords and link passwords.
  Login accepts passwords up to 1024 characters, to bound the hashing cost.
- **Rate limiting** (keys and what counts are in the contract's Precise rules): login per IP and per username;
  `/me/password` per account; every `/public/links/*` endpoint per IP, one shared counter of unknown tokens; unlock per link and IP pair, per IP and per
  link (100 per hour);
  link archives per link and IP pair. Return `RATE_LIMITED` with `Retry-After`. Suggested defaults: 10 failures per
  15 minutes per key (a successful login resets the username counter, a successful password change the `/me/password` counter); 20 link archive requests per hour per link and IP pair.
  - **Never let a per-username limit lock out the owner:** it must not block a correct password from an IP that is not
    itself limited (the per-IP limit answers `RATE_LIMITED` before the password is checked; the per-username limit only after a wrong
    password, which then answers `RATE_LIMITED` instead of `INVALID_CREDENTIALS` and counts for the IP but not again for the username). With a single admin,
    anyone knowing its username could otherwise lock it out.
- **Client IP, in practice** (`ClientAddressFilter`): Quarkus' proxy support stays off, because it takes the left-most
  `X-Forwarded-For` entry, which the client writes. Trusted proxies come from `paco.http.trusted-proxies` (IPs or
  networks; an invalid entry stops the app; empty trusts nobody, so behind a proxy everything is refused as plain
  HTTP: a loud failure, not a silent one). Entries are parsed as IP literals only, never through DNS. An entry that is
  not an IP literal stops the walk at the last trusted hop, so no client-written value ever becomes a rate-limit key.
  `X-Forwarded-Proto` is read from its right-most value.
- **Client IP and proxies:** the client IP is the socket peer unless the peer is a configured trusted proxy; then it is
  the right-most `X-Forwarded-For` entry not added by a trusted proxy. Rate limits and logs use it. Ignore forwarded
  headers from untrusted peers, or one wrong-password burst through the proxy would lock out the whole household.
- **Origins:** build absolute URLs from the origin the client used (`Host`, or `X-Forwarded-Host`/`X-Forwarded-Proto`
  from a trusted proxy); shared link URLs use the configured `publicOrigin` (reported by `GET /server`). Refuse requests
  that did not arrive over HTTPS (400, `header.X-Forwarded-Proto`), and never set cookies on them.
- **Proxy settings:** accept bodies of at least `uploadChunkMaxBytes`, do not buffer tus `PATCH` bodies, do not compress
  binary responses (they also send `Cache-Control: no-transform`), and use timeouts longer than one chunk transfer.
- **Request IDs:** globally unique (at least 96 random bits, or a ULID). Log an inbound `X-Request-Id` as
  `upstreamRequestId`; never reuse it. Every log line carries `requestId`, account ID, session ID, `deviceName`, and the
  upload, node, link or archive IDs involved.
- **Clocks:** durations that live only in memory (rate-limit windows) use a monotonic clock (`System.nanoTime`), so moving
  the wall clock neither extends nor clears them. Times stored in the database (the 30-second grace is `rotated_at`
  plus 30 seconds) use the wall clock, because they must hold across restarts. Destructive jobs
  (auto-purge, upload and archive expiry) skip their run, and log it, if the wall clock moved more than 5 minutes against
  the monotonic clock since the last run.
- **Same origin:** serve the API and the web app from the **same origin** behind one reverse proxy (for
  example Caddy, which also provides HTTPS on the LAN). This avoids CORS and keeps the cookie simple.
  If CORS ever becomes necessary, expose the tus headers and `Paco-Node-Id`, `Paco-Reason`, `Paco-Upload-State`,
  `Retry-After` and `X-Request-Id` with `Access-Control-Expose-Headers`.

## Storage model (what makes operations atomic)

- **Content is stored by ID, never by path.** Folders exist only in the database. Rename, move, trash and
  restore are single database transactions, so they are atomic however many files they touch.
  This is what backs the "atomic operations" guarantee in the contract.
- **Permanent deletion is logical first:**
  - In one transaction, mark the rows deleted and update quota. That transaction's result is the API response.
  - A background job then removes the bytes from disk, retrying until it succeeds.
  - This applies to purge, empty trash, the automatic purge after `trashRetentionDays`, and account deletion.
  - A disk error must never turn into a half-done API result.
- **Never leave a database row pointing at bytes that do not exist:**
  - Write bytes first, then commit the row.
  - Orphaned bytes (bytes without a row) are harmless; a cleanup job removes them, but only bytes older than 24 hours
    that no node, upload (including one that is finishing) or archive row references.
- **Every operation that adds or moves a node into a folder** (create folder, rename, move, restore, upload finishing)
  re-checks the destination inside its final transaction, under the per-space lock that trash, purge, empty trash and
  account deletion also take: a file is committed under a folder that is not in the trash, or the fallback applies (root
  folder for upload and restore, `NOT_FOUND` for create, rename and move). Hold the lock only for that final transaction, after
  the bytes are hashed and in final storage.
- **Trash items:** every node that was itself moved to the trash is a trash item: listed, restorable and purgeable, even
  after an ancestor is trashed. Exclude separately trashed descendants from an ancestor's `sizeBytes` and `freedBytes`.
- **Collision key:** NFC(full case fold(NFC(name))). Auto-rename takes the lowest free counter (the lowest n above the requested name's own suffix whose name is free: with `Foto.jpg`, `Foto (1).jpg` and
  `Foto (5).jpg` taken, another `Foto.jpg` becomes `Foto (2).jpg`),
  shortens the base at a grapheme-cluster boundary, then strips trailing dots and spaces before adding the suffix.
- **Disk unavailable:** if the storage disk is missing or unmounted, fail fast with `STORAGE_UNAVAILABLE` (503)
  and change nothing. Check it at startup and before content writes.

## Nodes

- **`etag` field:** the metadata version. It changes when the node's own name or parent changes, or when it is itself moved to the trash or restored as a trash item; changes to its ancestors or children do not change it. Implement it in phase 1, even though `If-Match` is only enforced in phase 5,
  so no migration is needed later. A request that changes nothing leaves it unchanged.
- **`modifiedAt`:** files: the content's modification time (the upload's `lastModified`, else the commit time).
  Folders: when a direct child was last added (create, upload, move in, restore), removed (move out, trash) or renamed;
  purging a trash item does not change it. Renaming, moving, trashing or restoring a node does not change its own `modifiedAt`.
- **Files always carry** `size`, `mimeType`, `sha256`, `downloadUrl` and `thumbnail` (the contract's `FileNode`);
  folders carry none of them. Before phase 4, `thumbnail` is `{status: none, url: null}`.
- **"In the trash"** means the node or any folder containing it was moved to the trash. Such a node is `NOT_FOUND`
  wherever it is addressed by ID (`/nodes/*`, `nodeIds` of archive requests, `POST /links`, `parentId` of uploads and moves, inside a shared folder); filters such as
  `GET /links?nodeId=` return an empty list instead. The trash endpoints accept only trash items (nodes that were themselves moved to the trash).
- **Trashed nodes free their names:** exclude trashed rows from the unique name index; restore resolves collisions.
- **Separately trashed items stay separate:** a node trashed before an ancestor keeps its own trash item and `purgeAt`;
  restoring or purging the ancestor does not touch it; restoring it while its parent is in the trash puts it in the root folder.
- **Overdue items:** a trash item past its `purgeAt` is treated as purged at once (hidden, `NOT_FOUND`), even before the job runs.
- **Spaces are private, the admin's included:** every account reaches only its own space. Another space, and every
  node, trash item, upload, archive and link in it, is `NOT_FOUND`, for the admin too. The admin manages accounts
  (`/admin/*`: quota, permissions, usage) without ever seeing their content. One method decides space access.
- **Depth:** at most 64 levels (a root folder is level 0), checked by `NodesAccessService` when a folder is created, an
  upload starts or a node moves (its deepest descendant counted, trash included). Without it a chain deeper than the
  1000-level guard of the ancestors query would hide a trashed ancestor, and deep ZIP paths would not extract.
  Finishing an upload and restoring a trash item fall back to the root folder instead of failing.
- **Root folder:** named after the owner's `displayName`, and renamed with it. That is why `displayName` follows
  the `NodeName` rules (at most 100 characters).
- **Listing order:** folders first, sorted by name, then files by the key; `order` applies within each group, so
  folders stay first with `desc`. `name`: natural order (Unicode root collation, case- and accent-insensitive, digit
  sequences by value). `type`: by `mimeType`, then name, both in the direction of `order`. Ties broken by node ID, in the same direction. The cursor encodes the same key.
- **Listing, in practice** (`NodesListingService`): folders and files are two queries, folders first; a page takes
  the folders after the cursor and, when they run out, the first files; the cursor records the group, the sort key and
  the node ID. Names compare with the `PACO_NATURAL` collation (V4) in SQL, sort and keyset alike.
- **Username:** the contract's pattern forbids Windows reserved names and a trailing dot, so a username is always a
  valid default `displayName` (and root folder name).
- **Cursors:** opaque, encoding the sort key and node ID, and bound to the request they came from: path, filters
  (`q`, `type`, `nodeId`, `createdBy`, `folderId`), `sort` and `order`.
  An unknown, expired or mismatched cursor → `VALIDATION_FAILED` (`query.cursor`, rule `invalidCursor`). Cursors are keyset
  positions valid for at least 1 hour across restarts: never keep them as in-memory state.
- **Search:** case- and accent-insensitive substring match on names, within one space, excluding trashed nodes
  and everything inside trashed folders, and never returning the root folder. `q` is NFC-normalised, not trimmed.
  Ranking (with the same folding): exact match, then prefix, then other matches; ties by natural name order, then node ID.

## Names and collisions

- **Goal:** nothing stored in Paco Drive may break when downloaded, extracted or synced on Windows or macOS.
- **Validation** (`NodeName` in the contract):
  1. Normalise the name to **NFC**.
  2. Validate it against the pattern, plus the UTF-8 length (255 bytes at most; the pattern cannot check bytes).
  3. Reject invalid names with `VALIDATION_FAILED`, or `UPLOAD_METADATA_INVALID` on uploads, with an
     `errors` entry for the field.
  4. Never fix a name silently on the server: the client fixes it and tells the user.
- **Comparison:**
  - Two names collide when their NFC forms are equal under **Unicode full case folding** (locale-independent;
    not just ASCII: `É`/`é` and `Straße`/`STRASSE` collide), because Windows and macOS file systems are case-insensitive.
  - Store a folded "comparison key" next to the display name, and put a unique index on parent + comparison key.
    The display name keeps the user's casing.
  - A node never collides with itself (a case-only rename is not a collision).
- **Auto-rename** (rules in the contract's conventions): `name (1).ext`; the counter goes before the last
  extension; dotfiles and folders have no extension; an existing ` (n)` suffix keeps counting; shorten the base
  if the result would exceed 255 bytes. Applies to folder creation, upload completion, rename, move and restore.
  Uploads return no code (tus success has no body); the client reads the node from `Paco-Node-Id`.
- **Races:** every operation that auto-renames (create folder, rename, move, restore, upload completion, migration) must
  end with distinct names under concurrency, and never return an error for a name race. They all take the per-space
  lock (`SpacesAccessService.lockOwnSpace`) before choosing the name, so they run one at a time in a space and the
  free name they pick stays free until they commit: no retry loop is needed. The unique index stays as the safety net.
- **Trash races:** restore, purge and empty trash lock the trash item, so exactly one wins. A restore or purge that loses is `NOT_FOUND`; empty trash purges, and counts, only the items still in the trash when its transaction commits.
- **Reference test cases for the validator** (the contract's pattern passes all of them):
  - Accept: `Vacanze 2026`, `Foto (1).jpg`, `.env`, `archive.tar.gz`, `Già fatto`, `日本語.txt`, `CONSOLE.txt`,
    `con1.txt`, `COM10.txt`, `nul_file`.
  - Reject: `a/b`, `a\b`, `a:b`, `a*b`, `what?`, `<x>`, `a|b`, `quote"d`, `ends.`, `ends ` (trailing space),
    `.`, `..`, `CON`, `con`, `Con.txt`, `CON .txt`, `nul.tar.gz`, `COM0`, `COM1`, `LPT0`, `lpt9.log`, `COM¹`, `lpt³.txt`,
    and names containing tabs, NUL or C1 control characters (U+0080–U+009F).
- **Known limit:** Windows Explorer can fail on very deep paths (over about 260 characters in total)
  when extracting ZIPs. Not enforced; mention it if users report it.

## Quota

- `usedBytes` = the account's own space: live files + trashed files + bytes reserved by in-progress uploads.
- **Reserve on tus `POST`:**
  - Reserve the full `Upload-Length` inside the same transaction that checks the quota, so two parallel
    uploads cannot both pass the check.
  - Release the reservation on completion (it becomes used), on cancellation and on expiry.
- **The admin's quota is null (unlimited)**, in the admin's own space.
- **Lowering a quota below current usage is allowed:** the user keeps everything but cannot upload anything that
  does not fit in the remaining quota.
- **Overdue trash items** (past `purgeAt`) stop counting toward `usedBytes` at once, before the job removes their bytes.

## Uploads (tus)

- tus is implemented by hand (no Java library fits the contract's extensions). The steps the protocol needs:
  - on create: validate metadata, check `write` and that the destination is an accessible folder, reserve quota;
  - on finish: check the size, compute `sha256`, create the node, release the reservation;
  - on terminate or expire: release the reservation.
- **Every tus response** (`OPTIONS`, `POST /uploads` and `/uploads/{uploadId}`; not `GET /uploads`, which is plain
  JSON) carries `Tus-Resumable: 1.0.0` and `X-Request-Id`, errors and `HEAD` errors included (the contract's `TusError`,
  `TusHeadError`). 412 also carries `Tus-Version`. The `HEAD` 200 echoes `Upload-Metadata`. `GET /uploads`, `HEAD` and
  `DELETE` need no permission flag; `PATCH` needs `write`.
- **Finishing is a state, not an instant:** the upload is complete only when its node is committed. While finishing
  runs, `HEAD` sends `Paco-Upload-State: finishing` and `Retry-After`, and an empty `PATCH` gets `UPLOAD_OFFSET_MISMATCH`
  with `Retry-After`. If finishing fails, `HEAD` shows offset = length without `Paco-Node-Id` and without that header;
  keep the bytes, and treat an empty `PATCH` at offset = length as "retry finishing". Never mark an upload complete
  without its node.
- **Safe resume:** `GET /uploads` echoes `lastModified`, `filetype` and `sha256`. If `sha256` is sent (64 hex digits,
  any case; otherwise `UPLOAD_METADATA_INVALID`), compare it on finishing, or on the `POST` for an empty file; on
  mismatch discard the upload (it then counts as cancelled: unlisted, reservation released, 410 with
  `uploadState: discarded`), create no node, and answer `UPLOAD_CONTENT_MISMATCH`.
- **`UPLOAD_GONE` carries `details.uploadState`** (`completed`, `expired`, `cancelled`, `discarded`) and, when completed,
  `details.nodeId`: keep that record for the 24 hours the upload stays queryable.
- **`filetype`:** lowercase it, drop parameters, and keep it only if it matches `type/subtype`; otherwise sniff (content
  first, then extension) and fall back to `application/octet-stream`. The inline rule compares this stored bare type,
  so `IMAGE/SVG+XML; x=y` can never slip through.
- **Uploads belong to the account,** not the session: any of its sessions, on any device, can resume or cancel one.
  `GET /uploads` lists the caller's incomplete uploads so a client that lost its local state can resume or cancel them.
- **Chunks:** advertise `uploadChunkMaxBytes` (64 MiB) in `GET /server`. Without `Upload-Checksum`, keep the bytes
  received before a dropped connection and advance the offset; with it, discard an incomplete chunk. A `PATCH` body larger than `uploadChunkMaxBytes` is accepted. The disk
  reservation of an upload is `Upload-Length − Upload-Offset`.
- **Order on creation:** the full order is in the contract's `POST /uploads` (`FILE_TOO_LARGE` → parent lookup →
  `NOT_A_FOLDER` → `QUOTA_EXCEEDED` → `STORAGE_UNAVAILABLE` → `STORAGE_FULL` → `UPLOAD_CONTENT_MISMATCH` for length 0). Unknown metadata keys are ignored; a repeated key keeps its last value.
- **Upload states:** an incomplete upload that expired or was cancelled answers 410 on every method for 24 hours,
  then 404 (uploads cancelled by deleting the creator's account, or the destination space's account, are 404 at once). A completed upload answers `HEAD` 200,
  `PATCH` 409 and `DELETE` 410 for 24 hours, then 404.
- **`Upload-Metadata` keys:** `filename`, `parentId` (both required), `filetype`, `lastModified`, `sha256` (optional).
  Missing or malformed → `UPLOAD_METADATA_INVALID`; a missing or invalid `Upload-Length` → `VALIDATION_FAILED`.
- **Empty files:** with `Upload-Length: 0` the upload is complete at creation: create the node immediately and
  return `Paco-Node-Id` on the `POST` (tus clients send no `PATCH`).
- **Finishing the last chunk:**
  - Create the node. If the destination folder is in the trash (itself or an ancestor) or no longer exists, create
    it in the root folder instead, so the upload is never lost.
  - Return its ID in `Paco-Node-Id` on that last `PATCH` if finishing completes within 30 seconds (otherwise 204 with
    offset = length and no `Paco-Node-Id`), and on `HEAD` for 24 hours afterwards.
  - Bytes must be in final storage before the node row is committed.
- **One `PATCH` at a time per upload;** a concurrent one (with `Retry-After`), or a `PATCH` to a completed upload, returns
  `UPLOAD_OFFSET_MISMATCH` with `expectedOffset`. A chunk that would go past `Upload-Length` → `FILE_TOO_LARGE`; none of that `PATCH`'s bytes are kept.
- **`sha256` of the whole file:** computing it incrementally across chunks is fine, but the hash state must
  survive a server restart mid-upload. If in doubt, compute it by reading the finished file.
- **The per-chunk `Upload-Checksum`** is optional for clients. When present, verify it before storing the
  chunk; on mismatch, store nothing and return `CHECKSUM_MISMATCH` (460). Support `sha1` (required by tus) and
  `sha256`; any other algorithm → `VALIDATION_FAILED` (`header.Upload-Checksum`).
- **Cancelling** (`DELETE`) is allowed even without `write`. On a completed, expired or already cancelled upload
  it returns `UPLOAD_GONE`, and it never deletes a created node.
- **Expiry:** an upload expires 24 hours (configurable) after its creation or the last `PATCH` that stored at least one
  byte, whichever is later, plus storage-down time (never disk-full time). `Upload-Expires` is an HTTP-date, absent once all
  bytes have arrived (`Upload.expiresAt` null). A job deletes expired uploads and releases their quota. An upload whose
  bytes have all arrived never expires, except after 7 days of finishing failing with `INTERNAL_ERROR` (then `expired`). An upload is expired from the
  instant `Upload-Expires` passes, before the job removes it (410 `expired`, not listed, reservation released).
- **Finishing after a restart:** on startup, and periodically, retry finishing for every upload whose bytes all arrived.
- **Live offset:** `HEAD` and `GET /uploads` report the bytes stored so far, including those of a `PATCH` still in
  flight, so another device sees the percentage grow in real time (owner requirement), not one jump per chunk.
- **DELETE during finishing** → `UPLOAD_OFFSET_MISMATCH` with `Retry-After`; during an in-flight `PATCH` it aborts it.
- **Stalled `PATCH`:** abort one that receives no bytes for 60 seconds (keeping its bytes), so a half-open connection
  never blocks resumes.
- **Uploads of other accounts** are `NOT_FOUND` on every method, for the admin too.

## Downloads, ETags, signed URLs

- **Two different tags.** The HTTP `ETag` header on downloads is `"<sha256 hex>"` (strong; `If-Range` uses it).
  The node's `etag` field is its metadata version (`If-Match` uses it). Never mix them. Thumbnails have their
  own ETag per size.
- **Range:** a single range (`bytes=a-b`, `bytes=a-`, `bytes=-n`). A last position past the end is clamped; a suffix
  longer than the file returns the whole file as 206; 416 (with `Content-Range: bytes */<size>`) only when the first
  position is at or past the end. Multi-range or malformed values, and any `Range` on an empty file, are ignored:
  200 with the full content. An `If-Range` that no longer matches (or is a date or a weak tag) → 200 with the full content. Thumbnails ignore `Range` and `If-Range` (always 200).
- **Headers on every download:** the file's real `Content-Type` (`application/zip` for archives; `text/plain` gets
  `charset=utf-8` only when the content is valid UTF-8), `Content-Length`, `ETag`, `Accept-Ranges: bytes`,
  `X-Content-Type-Options: nosniff`, and `Content-Disposition` per RFC 6266 (`filename="<ASCII fallback>"; filename*=UTF-8''<percent-encoded>`; the fallback replaces non-ASCII, `"`, `%`, `;` and `\` with `_`).
- **Every binary `GET` also answers `HEAD`** with the same checks and headers (errors in `Paco-Reason`).
- **Deleting bytes while someone reads them:** the byte-removal job must not cut a running download (wait for open
  reads, or rely on unlink-while-open). Later `Range` requests fail normally.
- **`disposition=inline` is a security boundary.** Honour it only for `image/*` except `image/svg+xml`,
  `video/*`, `audio/*`, `application/pdf` and `text/plain`; send everything else as `attachment`. Signed URLs are
  on the app's own origin, so serving an uploaded HTML or SVG file inline would let it run scripts as the app
  (stored XSS). Decide on the stored `mimeType` (never re-sniff at download time), and always send
  `Content-Security-Policy: sandbox` as a second barrier. Archives are always `attachment`.
  - **To test before phase 3 ships:** that browsers' built-in PDF viewers still render PDFs under `sandbox`. If one
    does not, drop `sandbox` for `application/pdf` only, and change the contract accordingly.
- **Caching:** downloads and thumbnails through a signed URL send `Cache-Control: private, max-age=<seconds until the URL expires>, no-transform`; otherwise `private, no-cache, no-transform`.
- **Thumbnails** (phase 4; existing and later-imported files are backfilled; a job that hits a full or unavailable disk
  stays `pending` and is retried, `failed` is only for undecodable content or content over the decoding limits (size, pixels, time)) for `image/jpeg`, `image/png`, `image/gif`, `image/webp`, `image/heic`, `image/heif`,
  `image/avif`, `video/mp4`, `video/quicktime`, `video/webm`, `video/x-matroska`; any other type is `status: none`.
  Never upscale, apply EXIF orientation, and use the frame at 10 % of a video's duration.
- **Signed URLs:**
  - Make them an HMAC over the resource (node or archive ID), the expiry and the principal:
    - the user ID and session ID for normal URLs (the URL dies with the session);
    - for link-scoped URLs, the link token, plus the recipient's user ID, session ID and signing epoch when the request carried a bearer (no epoch otherwise; the creator's state is enforced by `LINK_GONE`).
  - Lifetime: at least 24 hours, with `exp` rounded up to the next full hour, so the same principal gets the same URL for a resource until `exp` would move to the next hour. Exceptions: an archive's `downloadUrl` expires
    at the archive's `expiresAt`; a link-scoped URL issued under an `access` value expires at the earlier of its normal `exp` and that value's
    `expiresAt` (not rounded), and no link-scoped URL outlives its link's `expiresAt`.
  - Include a per-account signing epoch in the HMAC and bump it when the account's password changes (own or reset), or
    the account is disabled or deleted: every URL issued to it becomes `SIGNED_URL_INVALID`, and stays so if the account
    is enabled again.
  - After verifying the signature, **still re-check access**: the user's permissions for normal URLs; for
    link-scoped URLs, that the link still works and the node is still inside it.
  - Link-scoped URLs are issued only after the link's login and password requirements are met, and satisfy them
    by themselves. Never issue one before.
  - The signature must **not** cover `size` (thumbnails) or `disposition` (downloads): clients append those.
  - If a request carries both a bearer token and a signature, check the bearer first (its own 401 reasons); then the
    signature must be valid and, when the URL is bound to an account, that account must be the bearer's (otherwise
    `SIGNED_URL_INVALID`). A link-scoped URL bound to no account accepts any valid bearer.
  - Rotating the signing secret invalidates every URL; that is acceptable.
- **`downloadUrl` is `null`** when the caller lacks `read`, and for trashed files. Thumbnail URLs too: a thumbnail
  reveals content.

## Trash

- **Trashing a folder:** the folder is the trash item, and its whole subtree goes with it (descendants trashed earlier stay separate trash items).
- **Restore:**
  - Goes back into the original parent if it still exists and is not trashed; otherwise into the root folder.
  - Collisions auto-rename.
- **Purge:** `purgeAt` = `deletedAt` + `trashRetentionDays`, captured at deletion time. Changing the setting
  later does not move existing `purgeAt` dates. Emptying an empty trash returns `purgedCount: 0`.
- **`TrashItem.originalPath`** is the original parent folder's path from the root folder (`/`), without the root's name,
  computed when the trash is read. If that folder no longer exists or is in the trash, use the path captured when the
  item was moved to the trash.
- **Links into a trashed subtree** return `LINK_GONE`. They work again if the node is restored.
- **Purging deletes links:** purging a node (by hand, emptying the trash or automatically) deletes every link to it
  or to anything purged with it, and their archives, in the same transaction. A separately trashed descendant is not
  purged with it, so its links survive.

## Archives

- Built by a background job: ZIP, **STORE** (no compression), **ZIP64** (archives over 4 GB are normal), and
  the UTF-8 filename flag.
- **Selection:** look every ID up first: an unknown, trashed or inaccessible node → `NOT_FOUND` with the first such
  ID in `details.nodeId` (so a user never learns about another space). Ignore duplicate IDs and nodes inside another selected folder.
- **Default name:** the selected node's full name plus `.zip`, unless it already ends in `.zip` (case-insensitive):
  `foto.jpg.zip`, `backup.zip`; `Paco Drive <YYYY-MM-DD>.zip` (UTC) for several nodes. A given `name` gets `.zip`
  added unless it has it (never doubled); if the result exceeds 255 bytes, shorten the base.
- **ZIP entries:** each entry's time is the node's `modifiedAt` (DOS time plus the extended-timestamp field 0x5455, UTC).
- **Restarts:** a build interrupted by a restart starts again from the beginning on startup, with the same contents and
  `expiresAt`; a pending archive always ends `ready` or `failed`, unless it is deleted or reaches `expiresAt` first.
- **A failed archive's `error.requestId`** is the ID under which the build job logged the failure.
- **`ARCHIVE_STORAGE_FULL`** at request time carries `Retry-After` (estimated from the expiry of existing archives);
  when the estimate exceeds the whole temp limit it carries `details.maxSizeBytes` and no `Retry-After` instead.
- **Personal archives are never deduplicated;** `GET /archives` lists them. A pending archive still building at `expiresAt` is cancelled.
- **Temp space:** reserve the estimated ZIP size (source bytes, plus per entry, files and folders alike, 100 bytes + 2 × the UTF-8 byte length of its full path in the ZIP) against
  the temp limit in the same transaction that creates the archive; release it when the archive fails, is deleted or
  expires. Not enough → `ARCHIVE_STORAGE_FULL`.
- **A ready archive stays downloadable** until `expiresAt` even if its sources are later trashed or purged (except
  when the account owning them is deleted).
- **Contents are fixed at request time** (the set of files and their names). Each selected node is a top-level
  entry, a folder with its whole subtree, empty folders included. Colliding top-level names (NFC + case folding)
  are auto-renamed with the usual rules.
- **All or nothing:**
  - If any file cannot be read, including one moved to the trash or purged during the build, delete the partial ZIP.
  - Set `status: failed` with `error` = `ARCHIVE_SOURCE_UNREADABLE` and `details.failedNodes`.
  - Downloading a failed archive returns `ARCHIVE_FAILED`, with `failedNodes` only when that was the cause.
- **Integrity and progress:** compute `sha256` while writing. Update `progress` (source bytes) as you go.
- **Temporary space and expiry:**
  - Build in a dedicated temp area with its own size limit. Not enough room at request time → 507
    `ARCHIVE_STORAGE_FULL`; running out mid-build → `status: failed` with `error.reason` `ARCHIVE_STORAGE_FULL`.
  - Archives expire 24 hours after creation, and a job deletes them; afterwards they are `NOT_FOUND`.
  - They do not count toward quota.
- **Visibility:** an archive is visible only to its creator, under `/archives/*`. A link archive belongs only to its
  link and lives only under `/public/links/{token}/archives/…`; archive IDs must be unguessable. Revoking or deleting
  a link deletes its archives.
- **Link archive abuse:** an identical request (same link, same deduplicated `nodeIds`; `name` is not compared) returns the existing pending or ready archive with 202, even when the link and IP pair is rate-limited or the link's archive limits are reached (the shared per-IP limit still applies); never reuse a failed or expired one, one expiring within 1 hour, or one whose file set or names changed.
  A link has at most 5 pending or ready archives, and link archives together reserve at most half of the temp space. Too many requests per link and IP pair → `RATE_LIMITED` (only requests that pass the login and password checks and create a new archive count). Link archives survive a pause or the node being in
  the trash, but are reachable only while the link works, and are deleted with the link. A link archive never outlives
  its link's `expiresAt`, fails if one of its files leaves the link's scope while it is pending, read or not, and a ready one with such
  a file is deleted. A file leaves the scope when it is moved out of the shared node, or trashed or purged, by itself or
  with a folder below the shared node; the shared node (or a folder above it) going to the trash does not count.
- **Account deletion** cancels every upload into the space and deletes every archive, pending, ready or failed and whoever created it, that contains files from the space.
- **Polling:** the `202` carries `Location` and `Retry-After` (1–2 seconds); `GET` while pending and
  `ARCHIVE_NOT_READY` carry `Retry-After`.

## Download links

- **Token:** 128 random bits, base64url (22 characters, pattern `^[A-Za-z0-9_-]{21}[AQgw]$`); a malformed token is
  `NOT_FOUND`. Shared URLs are `{publicOrigin}/s/{token}` for every client. Store it so it can be looked up, and compare
  in constant time.
- **A link works only while its creator exists, is enabled and has `read`.** Otherwise it is `paused`: `LINK_GONE`
  until that is restored. Deleting an account deletes its links and every link into its space; purging a node deletes
  the links to it or to anything purged with it. Links are immutable (revoke and create a new one to change them); a node
  may have any number of links. `expiresAt` must be at least 1 minute after server time.
- **Public link rate limit:** every `/public/links/*` endpoint shares one per-IP counter of unknown-token `NOT_FOUND`
  answers (each distinct unknown token counts once per window), checked first, before the token is resolved; a limited IP
  gets 429 even for a valid token.
- **Revoking** deletes the link and its archives.
- **`Link.status` precedence:** `expired` > `nodeInTrash` > `paused`. Links to an overdue trash item are treated as deleted.
- **Recipients:** any enabled account satisfies `requireLogin`; the recipient's own `read`/`write` flags are not
  checked, because the link grants the access.
- **`access` values** from `POST /public/links/{token}/unlock` (not bearer tokens): valid 12 hours but never past the link's `expiresAt`, bound to the link (and
  to the user when the link requires login). Unlocking a link without a password → `LINK_PASSWORD_NOT_SET`; on such
  a link an `access` parameter is ignored.
- **Check order** on public endpoints (each operation in the contract lists its own): the shared per-IP limit (429); unknown token → `NOT_FOUND`;
  expired, node in the trash, or paused → `LINK_GONE`; a sent bearer must be valid; then `exp`/`sig`, if present,
  must be valid; body and query (400); `requireLogin` → `LINK_LOGIN_REQUIRED`;
  password → `LINK_PASSWORD_REQUIRED`; `folderId`/`nodeId`/`nodeIds` outside the shared node → `NOT_FOUND` (checked at
  request time: a node moved out stops being reachable); a file where a folder is expected (as `folderId`, or a file link
  without `folderId`) → `NOT_A_FOLDER`; link archive creation: an identical reusable archive → 202 with it, then too many
  requests → `RATE_LIMITED`, then archive limits or temp space → `ARCHIVE_STORAGE_FULL`; unlock has its own order, with
  `LINK_PASSWORD_NOT_SET`. `GET /public/links/{token}` reports the
  login and password requirements in its body instead of failing.
- **Scope leaks:** inside link responses the shared node's `parentId` is `null`.

## Batch (phase 5)

- **Reuse the single-endpoint logic.** Each operation calls the exact same service function as its single
  endpoint, so permissions, codes, `details` and `If-Match` behave identically. Never duplicate that logic.
- **Validate everything first** (schema, `NodeName`, UTF-8 length, `ifMatch` syntax): any failure → 400 and nothing runs.
- **The same node may appear several times;** each operation runs against the state the earlier ones left.
  Without `write`, nothing runs: 403 `WRITE_PERMISSION_REQUIRED`.
- **Execution:** sequential, in request order, not atomic. An unexpected error on one operation is reported in
  `failures` and the batch continues.
- **Response:** split results into `successes` and `failures` (each entry keeps its `index`). The overall code
  depends only on the counts:
  - no failures → `BATCH_COMPLETED` (200);
  - some succeeded and some failed → `BATCH_PARTIAL` (200);
  - nothing succeeded → `BATCH_FAILED` (422).

## Open decisions (ask the owner; do not invent)

- **Storage layout. Decided (owner, 2026-12-29):** one file on disk per file node, named by a random `storage_key`,
  never by its path or name, under one configured root (`paco.storage.root`):
  - `blobs/<k[0:2]>/<k[2:4]>/<storage_key>`: committed content; the two levels keep directories small;
  - `uploads/`: uploads in progress; `archives/`: ZIP builds. All under the same root, so the final rename of an
    upload into `blobs/` is atomic (same file system);
  - no deduplication, ever: each node owns its bytes, so no bug can delete another account's content;
  - a sentinel file `.paco-storage` in the root, holding the storage ID (`st_...`) also kept in `settings.storage_id`:
    when it is missing or names another storage (the disk is not mounted and the mount point is an empty folder on the
    system disk, or another disk is mounted) the answer is `STORAGE_UNAVAILABLE`, and nothing is written there. The
    server writes it only at the first start of an installation (no ID recorded yet); a sentinel already there then is
    another installation's disk and is never adopted. `StorageProbeJob` checks it at startup and every
    `paco.storage.probe-every`; content operations read the result (`StorageStatus`);
  - finishing an upload `fsync`s the file and its directory before the row is committed, so a power cut never leaves a
    committed node with missing or truncated bytes;
  - the database is the only source of truth for names and folders: the disk changes only when content is added or
    purged. Backups take the database and the storage root together; an export script (later, with the setup
    scripts) rebuilds the real folder tree with real names from the database, with hard links.
- **Deployment of the data. Decided:** the storage root and the production database are host directories bind-mounted
  into their containers (for example `/srv/paco-drive` → `/data`), never named volumes and never the container's own
  file system, which is lost when the container is recreated. The host directory belongs to the container's non-root
  user.
- Decided: Java + Quarkus, PostgreSQL.
- **How the first admin account is created.** Decided: the owner creates it by hand, and there is no
  API endpoint for it on purpose. Decided: setup scripts run by the owner from the server shell, never exposed over the
  network (see `backend-architecture.md`); a reset script handles a forgotten admin password, ending all the admin's
  sessions and clearing the admin's login rate limit. Still open: how the scripts are written.
- **Native deep links (open: whether, when and how):** the web origin would serve `/.well-known/apple-app-site-association` and `assetlinks.json`
  claiming `/s/*`, so shared links open in the native app.
- Maximum file size (`Tus-Max-Size`, also `maxFileSizeBytes` in `GET /server`), the archive temp-space limit, and the
  upload expiry window.
- Migration from the old Paco Drive. Old names may break the `NodeName` rules or collide once case is ignored;
  the migration must fix them, keeping a report of every rename. Decided: the import runs while the API is not serving
  (no client ever sees a half-imported space); files without a known type get `application/octet-stream`; imported files
  get thumbnails like new uploads.

## Edge cases (second verification)

- **Routes and phases:** unknown paths and methods, and operations above the live `phase`, answer `NOT_FOUND` right after
  the HTTPS check. A `POST /uploads/{uploadId}` without `X-HTTP-Method-Override` is `NOT_FOUND`.
- **Inputs:** a body sent to an operation without one is ignored; ignore `Authorization` on `security: []`
  and refresh-cookie-only operations. A trusted proxy that sends no `X-Forwarded-Proto` means plain HTTP: refuse it.
- **Rate-limit keys:** IPv6 by /64 prefix; the username key is the ASCII-lowercased username.
- **Token and session cleanup** (`jobs/AuthCleanupJob`, every `paco.auth.cleanup.every`): deletes refresh tokens
  expired more than `paco.auth.cleanup.keep-for` ago (rotated or not), sessions ended more than that ago (with their
  tokens), then live sessions left without any refresh token (about 60 days without a refresh: nobody can use them;
  their access tokens then answer `invalidToken`). Like every destructive job it skips a run when the wall clock moved
  more than 5 minutes against the monotonic clock since the previous run; the first run after startup only takes
  that reference.
- **Login limits, in practice** (`AuthLoginRateLimitService`): `paco.auth.login-rate-limit.max-failures` and `.window`
  (configuration, not code). Sliding window in memory; each key keeps at most max-failures times, and keys whose failures
  have all expired are dropped once there are many. The IP check comes before the password, so a limited IP costs no
  hashing. Two concurrent failures may both pass the check: the limit can be exceeded by the number of requests in
  flight, which Argon2id keeps small.
- **Sessions:** keep rotated token hashes until
  30 days after their own expiry (on a live session an expired token is `SESSION_REVOKED` `expired` and revokes nothing; on an
  ended session it gets the stored cause); keep ended sessions (cause only) for 30 days after they end.
- **Final `PATCH`:** wait for finishing for at most 30 seconds; if it is still running, answer 204 with offset = length and
  no `Paco-Node-Id`. An upload whose bytes all arrived no longer expires; after 7 days of finishing failing with
  `INTERNAL_ERROR` (counted from the first such failure; any other outcome restarts the count) it ends with `uploadState: expired`. Only a `PATCH` that stores a byte extends expiry.
- **Storage-down time:** a probe every 30 seconds records outage intervals; upload expiry adds their total since the upload's
  creation or the last `PATCH` that stored a byte, whichever is later.
- **Range:** `bytes=-0` → 416 on a non-empty file; on an empty file every `Range` is ignored. `HEAD` ignores `Range`.
  `If-None-Match`, `If-Modified-Since`, `If-Unmodified-Since` and `If-Match` are ignored on binary responses (no 304);
  `If-Range` still applies.
- **`text/plain` charset:** decide UTF-8 validity once when the node is committed and store it.
- **Orphan cleanup:** thumbnails are referenced by their node.
- **Archives:** the temp estimate per entry (files and folders) is 100 bytes + 2 × the UTF-8 byte length of its full path in
  the ZIP; reserve it at request time. `failedNodes.path` is the path at request time, for personal archives too. A link
  archive is reused only if its file set and entry names would be identical if requested now. Under an `access` value, an
  archive's `downloadUrl` expires at the earlier of the archive's and the `access` value's `expiresAt`.
- **`lastModified`:** an integer from 0 to 253402300799999; otherwise `UPLOAD_METADATA_INVALID` (rule `format`).
- **Logs:** redact link tokens in paths (keep the first 4 characters), the `access` and `sig` parameters, and every token.
