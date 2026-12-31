# Roadmap

What the backend implements today, and the order of the work ahead. The contract
(`docs/api/paco-drive.v1.openapi.yaml`) describes the target; this file says which parts of it are live. Each step is
reviewed and committed on its own.

## Done

- **Foundations:** `GET /server`, the response envelope and error catalog, request IDs, access logs, HTTPS and trusted
  proxies.
- **Accounts:** login, refresh with rotation and reuse detection, logout, rate limits, token cleanup; `GET /me`,
  `PUT /me/password`; administration of users (list, create, read, update, password reset) and settings.
- **Spaces and folders:** `GET /spaces`, `GET /spaces/{spaceId}`; `GET /nodes/{nodeId}` with its ancestors; folder
  listing with natural sort and cursors; folder creation, rename and move with auto-rename; the 64-level nesting limit;
  folder counts and the open folder's size.
- **Uploads, so far:** the storage root and its sentinel (U1); tus discovery (U2a); starting and listing uploads, with
  quota and disk reservations (U2b).

## Next: files (phase 1)

1. **U3a:** `HEAD` and `DELETE /uploads/{uploadId}`: upload state, `UPLOAD_GONE` for 24 hours, bodyless `HEAD` errors.
2. **U3b:** `PATCH /uploads/{uploadId}`: chunks, checksums, one `PATCH` at a time, the live offset other devices see,
   stalled connections.
3. **U3c:** finishing: size and `sha256` checks, type detection, the file node with auto-rename, the root-folder
   fallback; empty files on `POST`.
4. **Listing filters and `kind`:** the `kind` of every node (stored when a file is created) and the listing filters
   (`kind`, `name`, `modifiedFrom`/`To`, `createdFrom`/`To`, `sizeMin`/`Max`) with `total`. After U3c, because the kinds of
   files come from the type detected on finishing. Until this step, node responses carry no `kind` and listings no
   `total`.
5. **U4:** upload expiry and the resumption of interrupted finishing after a restart.
6. **U5:** downloads: signed URLs, `GET /nodes/{nodeId}/content` with `Range`, safe `Content-Disposition`, and the file
   fields in every node response.

Open: whether `GET /uploads` should also list uploads that ended in the last 24 hours (completed, expired, cancelled,
discarded), so other devices see them.

## Then (phase 1)

- **Trash:** `DELETE /nodes/{nodeId}`, listing, restore, purge, empty trash, automatic purge, removal of content from
  disk.
- **ZIP archives** of folders and of several files.
- **`DELETE /admin/users/{userId}`**, once every kind of data an account owns exists.

## Later phases

2. Download links (the shared-folder listing has the folder listing's filters). 3. In-browser preview and search by name
   (with the same filters).
4. Thumbnails. 5. Batch operations and `If-Match`.

## Identity service for the Paco suite (contract v2)

Paco Drive is meant to become the hub of a suite of apps (documents, calendar, notes, a video player) that share one
set of accounts. Before Paco Drive is exposed outside the home network, sign-in moves to a separate identity service
that every app of the suite uses, with multi-factor authentication. This replaces `/auth` in the contract, so it is a
new major version of the API (v2).

- **Candidate:** Ory Kratos, self-hosted: accounts, passwords, passkeys, TOTP, recovery codes, sessions and attempt
  limits, with no screens of its own (the suite draws them). To be confirmed with a hands-on trial before the work
  starts; Authelia and Kanidm are the alternatives considered.
- **Factors:** passkeys (fingerprint, Face ID, security keys; several per account), TOTP as the alternative, and
  one-time recovery codes. An account can never remove its last factor.
- **Reset:** no API reachable from the network can reset another account's factors, the admin's included. Kratos's
  admin API listens only inside the server; a reset is done from the server's shell, like the admin password reset.
- **Self-service:** each user sees and revokes their own passkeys (name, last use) and regenerates recovery codes.
- **Not built in the meantime:** no multi-factor authentication inside the current `/auth`; it would be thrown away.
- **Open:** whether multi-factor authentication is mandatory for every account.

## Outside the phases

- Production deployment (bind-mounted data, setup scripts, an export script that rebuilds the folder tree with real
  names).
- Migration from the previous Paco Drive.
- A final performance pass, once the frontend exists.
