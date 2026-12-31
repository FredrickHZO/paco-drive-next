# Frontend implementation notes

Read these first:
- `PRODUCT.md`: what the product is and for whom.
- `docs/api/paco-drive.v1.openapi.yaml`: the contract, which is the source of truth for behaviour.

This file covers what the contract cannot say: non-obvious behaviour, flows and traps.
If this file and the contract disagree, the contract wins; fix this file.

The stack is a React single-page application built with Vite. Every screen sits behind a login, so server-side
rendering would bring nothing: the production build is a set of static files served by the same reverse proxy as the
API, with no Node.js process. A native mobile app will follow and use the same contract, so keep the API client and the
domain logic free of browser-only assumptions, ideally in a shared package.

- **Responsive:** every screen works on phones, tablets and desktops (touch and pointer, narrow and wide), not only
  the ones the native app will not cover.
- **Internationalisation:** Italian and English from the start. Every user-facing string goes through the i18n layer,
  with plural rules and interpolation; dates, numbers and sizes are formatted with `Intl` for the active locale (sizes
  in binary units, 1 GB = 2^30 bytes, as `PRODUCT.md` says). The browser's language is the default; the user's choice
  is remembered on the device. Adding a third language must mean adding a translation file, nothing else.

## Ground rules

- **No code generators, ever.** API types and the client are written by hand from the contract.
  - Nodes are `FileNode | FolderNode` (by `type`) and archives `ArchivePending | ArchiveReady | ArchiveFailed`
    (by `status`): write them as discriminated unions and narrow on those fields instead of checking for optional
    properties.
  - Response code constants are written by hand from `x-paco-codes` and kept in sync with the contract.
  - Update the types in the same change whenever the contract changes.
- **Reliability over features.** Upload and download state must survive reloads and flaky connections,
  and the UI must never claim something succeeded when it did not.
- **Phases** (`x-phase`): build only what the backend has implemented. Do not mock past it in production code.
  Read `GET /server` at start-up, when the app returns to the foreground, and after every token refresh: `phase` says
  which features are live (hide the others), and `uploadChunkMaxBytes` sizes uploads. If `apiVersion` has a different
  major version than the client was built for, stop and ask the user to update.
- **Storage offline:** `STORAGE_UNAVAILABLE` (503) only comes from content operations and carries `Retry-After`. Show
  "storage offline", retry idempotent requests and tus chunks after `Retry-After`; it is not an unexpected error.
- **Lists can shift while paging** (another tab renames or moves items): deduplicate by ID, keeping the first.
- **Not from Paco Drive:** an error response (4xx/5xx) whose body is not the JSON envelope (for `HEAD`: without
  `Paco-Reason`), or any response without `X-Request-Id` (a proxy's 413/502/504 page), is a network error: retry
  idempotent requests with backoff, `HEAD` and resume tus uploads; never map it to a `reason`. Successful downloads and
  tus successes have no envelope by design.
- **Time:** compare `accessTokenExpiresAt`, `purgeAt`, `expiresAt` with server time (offset from the response `Date`
  header), not with the device clock alone. Send link `expiresAt` at least 1 minute after server time.
- **Messages:** every error `reason`, and every validation `rule`, maps to UI text. `SESSION_REVOKED` has
  `details.cause` (for example "your password was changed"); `UPLOAD_GONE` has `details.uploadState`; `QUOTA_EXCEEDED`,
  `FILE_TOO_LARGE` and `RATE_LIMITED`/`Retry-After` give the numbers a helpful message needs. `STORAGE_FULL` means the
  server's disk is full: tell the user to contact the admin, and do not retry automatically.

## The API client (build this once)

- **One wrapper** handles every JSON response:
  - It parses the envelope.
  - It returns `data` on success.
  - On error it throws a typed error carrying `code`, `reason`, `details`, `errors`, `requestId`, and `data`
    when present (only `BATCH_FAILED` has it).
- **Branch on `reason`, never on `message`.** `message` is English and for developers. User-facing text comes
  from a `reason` → UI text map, so translations live only in the frontend.
- **Unexpected errors** (`INTERNAL_ERROR` and anything unmapped): show a short apology plus the `requestId`,
  so the owner can find the request in the server logs.
- **`HEAD` responses have no body;** read the status and the `Paco-Reason` header.
- **Validation errors** (400 `VALIDATION_FAILED`, and `UPLOAD_METADATA_INVALID`): `errors[].field` is a JSON
  Pointer for body fields (`/name`), `query.<name>` for query parameters, `header.<name>` for headers, or
  `header.Upload-Metadata.<key>` for tus metadata. Map body fields to the form field they name. Four
  query/header errors are normal and must be handled:
  - `header.Upload-Metadata.filename`: show the name rule;
  - `query.cursor`: the cursor expired; reload the list without it;
  - `query.q`: the search text is empty or too long (200 characters at most); say so;
  - `header.X-Forwarded-Proto` (rule `httpsRequired`): the app was opened over plain HTTP (see Edge cases, first verification).

  Any other query or header error, and any `MALFORMED_REQUEST`, is a bug in the client: treat it as unexpected
  and show the `requestId`.

## Session (web)

- **Login:** send `refreshTokenTransport: "cookie"`.
  - The refresh token arrives only as an `HttpOnly` cookie; JavaScript cannot and must not read it.
  - Requests must include credentials (same origin).
- **Access token:** keep it **in memory only**. Never put it in `localStorage` or `sessionStorage`.
- **On page load:** call `POST /auth/refresh` (no body) to get an access token from the cookie. If that fails,
  show the login.
- **On `ACCESS_TOKEN_EXPIRED`:**
  - Refresh **once** and retry the request.
  - Use a single in-flight refresh shared by all requests in the tab (a single-flight promise). If another tab
    refreshes at the same moment, the server answers both (for 30 seconds), each with a newer pair; the cookie keeps the last one set, so tabs that refresh within 30 seconds of each other converge on the newest token; a response delivered after a newer one
    can leave the cookie on a rotated token, which counts as reuse once its grace has passed.
  - After a server upgrade an old access token may no longer verify: it comes back as `ACCESS_TOKEN_EXPIRED`, so the
    normal refresh handles it.
- **On `SESSION_REVOKED`** (it can come from any request: logout elsewhere, a password change, a disabled
  account): clear in-memory state, stop uploads without `DELETE` (see Logout) and go to the login; on `/s/*` instead
  drop the bearer and restart from `GET /public/links/{token}` anonymously. Do not retry.
- **Permissions can change at any time** (the admin may change them mid-session):
  - Use the `account` from login or `GET /me` to hide actions the user cannot perform.
  - Still handle `READ_PERMISSION_REQUIRED` and `WRITE_PERMISSION_REQUIRED` gracefully wherever they appear, and
    refresh `/me` when they do. `ACCOUNT_DISABLED` comes only from login: show it on the login screen.
- **Every account has at least one flag,** so every account can list its own space.
- **Write-only accounts** (`read: false, write: true`):
  - They see listings but get `downloadUrl: null` and `thumbnail.url: null`.
  - Hide download, preview, link and archive actions; never show a broken button.

## Media and downloads

- **Downloads go straight to disk through the browser (owner requirement):** never fetch a file into memory and then
  hand it to the browser (the old app did: a fake progress bar, then an instant save, and it broke on large files).
  Navigate to the signed URL; the browser's own download manager shows progress and resumes with `Range`. The app does
  not track downloads.
- **Use the signed URLs** (`downloadUrl`, `thumbnail.url`, the archive's `downloadUrl`) directly in
  `<img>`, `<video>` and `<a download>`. Never attach the bearer token to them.
- **Extra parameters:** add `&size=sm|md|lg` to a thumbnail URL, and `&disposition=inline` to preview a file
  in the browser (phase 3). Do not change anything else in the URL.
- **Inline preview** works for images (except SVG), video, audio, PDF and plain text. Show PDFs with pdf.js fed from
  `downloadUrl` (the browser viewer may refuse a sandboxed document); for HEIC/HEIF, which browsers often cannot decode, show the `lg`
  thumbnail; for other undecodable images (some TIFF), offer the download. Any other type is always downloaded,
  even with `disposition=inline` (a security rule), so do not offer an in-browser preview for it.
- **Signed URLs last at least 24 hours** (an archive's, until the archive expires; a link-scoped signed URL obtained with `access`,
  until that `access` expires; never past the link's `expiresAt`). They stop working when the session that obtained them
  ends, logout included. If a media element fails to load,
  fetch the node, archive or listing again for fresh URLs. Tags like `<img>` do not expose the error body.
- **Folder or multi-file download:**
  1. `POST /archives` with the node IDs.
  2. Poll `GET /archives/{archiveId}` every 1–2 seconds (`Retry-After`, sent while pending, suggests it) and show `progress`.
  3. When `ready`, navigate to `downloadUrl`.
  4. When `failed`, branch on `error.reason`. For `ARCHIVE_SOURCE_UNREADABLE`, list `error.details.failedNodes`:
     the archive is all or nothing, so nothing was downloaded.
- **Folders cannot be downloaded through `/content`;** the server returns `NOT_A_FILE`. Always use archives for folders.
- **Before starting a download by navigation** (`<a download>`, `window.location`), send `HEAD` to the signed URL. If it
  fails, show the `Paco-Reason` instead of letting the browser save an error page as the file.
- **Signed URLs are stable for about an hour** (same URL for the same resource until `exp` moves to the next hour; URLs
  capped by `access` or a link's expiry are exact), so refetching a listing does not reload
  every image.

## Uploads

- **Always visible (owner requirement, fundamental):** the user always knows what is uploading. A transfers panel is
  reachable from every screen and a counter of running uploads stays on screen when the panel is closed; closing or
  hiding the panel never hides an upload. Each upload shows its percentage, updated in real time from tus-js-client's
  `onProgress` on the device that sends it, and from `GET /uploads` (`offset` / `length`, polled while uploads are
  listed) for uploads driven by another tab or device. Failed and paused uploads stay listed with their reason until
  the user resumes or cancels them. The old app hid them once dismissed: never do that.
- Use `tus-js-client` against `/api/v1/uploads`.
  - **Metadata:** `filename`, `parentId`, `filetype`, `lastModified` (from `File.lastModified`), and `sha256` when the
    file can be hashed.
  - **Access token:** set it on **every** request with `onBeforeRequest`. Uploads last longer than an
    access token; refresh on `ACCESS_TOKEN_EXPIRED` the same way as the API client, then let tus retry.
  - **Resume:** keep tus's resumable URL storage enabled (fingerprinting), so an upload interrupted by a
    reload or a network drop resumes instead of restarting. Set `chunkSize` to `uploadChunkMaxBytes` from
    `GET /server`, so a drop loses at most one chunk. Use a custom `fingerprint` that includes the destination
    `parentId`, and set `removeFingerprintOnSuccess: true`, so the same file sent to another folder, or sent again,
    never resumes an unrelated or finished upload. Hold a Web Lock per fingerprint, taken before the `POST` (see Edge cases, second
    verification), so only one tab creates or drives an upload.
  - **Recovery:** uploads belong to the account, not the browser. `GET /uploads` lists the unfinished ones; offer to
    resume or cancel them, for example after a cache clear or on another device. Resume only when name and size match,
    `parentId` is the chosen destination, and either `sha256` was sent and matches the local hash, or (without `sha256`) `lastModified` matches; browsers report
    the current time when they do not know it, so `lastModified` may differ between picks; otherwise start a new upload and cancel the listed one. Send the `sha256` metadata key whenever
    the file can be hashed: the server then rejects a mismatch (`UPLOAD_CONTENT_MISMATCH`) instead of storing a
    corrupted file. On `UPLOAD_CONTENT_MISMATCH`, mark the file failed and offer to upload it again from the start.
  - **Disk full:** on `STORAGE_FULL` (507, on `POST` or `PATCH`) stop and do not auto-retry (configure tus-js-client's
    `onShouldRetry` to return false for 507). Show "server disk full, contact the admin" and offer a manual Retry: after a
    failed `POST`, create the upload again; after a `PATCH`, `HEAD` and resume from its offset (before `Upload-Expires`);
    when finishing failed (offset = length), send an empty `PATCH`.
  - **Finishing:** if the final `PATCH` fails with a 5xx other than 507, or its response was lost, `HEAD` the upload. With
    `Paco-Upload-State: finishing`, wait `Retry-After` and `HEAD` again. Without it, offset = length and no
    `Paco-Node-Id` means finishing failed: send an empty `PATCH` at that offset to retry.
  - **Token expiry during a chunk:** before each `PATCH`, refresh if the access token expires within the chunk's expected
    transfer time (at least 2 minutes, measured against server time). After a network error on a `PATCH`, `HEAD` first;
    if that says `ACCESS_TOKEN_EXPIRED`, refresh and resume.
  - **`UPLOAD_GONE`:** read `details.uploadState`; if `completed`, `details.nodeId` is the file that was created.
  - **Lost `write` mid-upload** (`WRITE_PERMISSION_REQUIRED` on a `PATCH`): pause the upload, keep it resumable, and
    offer Cancel to free its reserved quota.
  - **Result:** on success, read the new node's ID from the `Paco-Node-Id` header of the last response.
    For an empty file the last response is the creating `POST`. If the final response was lost, `HEAD` on the
    upload URL still returns `Paco-Node-Id` for 24 hours.
  - **Errors:** read the JSON body of the failed response to get the `reason` and `details`. For example,
    `QUOTA_EXCEEDED` carries `details.quota`.
- **The destination can disappear:** if the folder is moved to the trash during the upload, the file is saved in
  the root folder. Compare the node's `parentId` with the folder you uploaded into and tell the user.
- **Fail fast on quota:** `usedBytes` and `quotaBytes` are in the account and the space. Warn before starting
  when a file obviously will not fit. The server still has the final word.
- **Concurrency:** limit parallel uploads (around 3) and keep a visible queue with per-file state:
  queued, uploading with percentage, done, or failed with its reason.
- **Quota running out mid-queue:** on `QUOTA_EXCEEDED`, mark that file failed, keep uploading the queued files that
  still fit according to `details.quota`, and refresh `/me` after each completion or failure.
- **Dropping a folder:** create the tree with `POST /nodes/{nodeId}/children` (the top folder auto-renames on a
  collision, for example `Vacanze (1)`; folders are never merged), then upload each file into its new folder.
- **Invalid file names:** files from Linux, Android or cameras can have names the server refuses (see
  `NodeName`). Before uploading, fix the name and tell the user what changed:
  - replace each forbidden character, and control characters, with `_`;
  - shorten names over 255 UTF-8 bytes at a grapheme-cluster boundary, keeping the extension;
  - strip trailing dots and spaces;
  - add `_` right after a Windows reserved base, before any spaces or extension (`CON.txt` → `CON_.txt`, `CON .txt` →
    `CON_ .txt`, `COM0` → `COM0_`, and `CON ` → `CON` → `CON_`), then check the 255-byte limit again;
  - if nothing is left (`...`), use `_`.

  Keep these rules in the shared package, so the native app applies the same ones.
- **Name inputs** (new folder, rename): normalise to NFC, then validate with the contract's `NodeName` pattern
  plus the UTF-8 byte length, and explain the rule. Do not wait for the server to say no.
- **Collisions:** names collide ignoring case (`Foto.jpg` and `foto.JPG`). The server auto-renames, but a
  tus success has no body and therefore no `*_RENAMED` code.
  Fetch the node from `Paco-Node-Id`, compare its name with the **NFC form** of the file name you sent (macOS
  sends decomposed accents), and tell the user if it differs.

## Auto-rename feedback

- `FOLDER_CREATED_RENAMED`, `NODE_UPDATED_RENAMED` and `NODE_RESTORED_RENAMED` include `data.requestedName`.
  Show something like "saved as *Foto (1).jpg*": the user asked for one name and got another.

## Trash

- Show each item's `originalPath` (its original parent folder) and `purgeAt` ("deleted permanently in 12 days").
- A restore may land in the root folder if the original folder no longer exists or is itself in the trash.
  Compare the restored node's `parentId` with `originalParentId` and tell the user where it went.

## Download links

- **The shared URL** is `{publicOrigin}/s/{token}` for every client (web and native), with `publicOrigin` from
  `GET /server`; never build it from `window.location`.
- **Recipient flow:**
  1. `GET /public/links/{token}`. It does not fail on login or password: it reports them.
  2. If `requiresLogin`: send the user to the login, then back to the link.
  3. If `requiresPassword`: call `POST /public/links/{token}/unlock`. Keep the returned `access` (valid until its `expiresAt`: at most 12 hours)
     in memory, or in `sessionStorage` for that tab only, and add `?access=` to every public link **API call**.
     Never add it to signed URLs: they already satisfy the link's requirements.
  4. Otherwise `node` is present: show it, or browse it if it is a folder. When browsing,
     `GET /public/links/{token}/children` returns the current `folder` with `ancestors` (starting at the shared
     folder, included; empty for the shared folder itself) for breadcrumbs.
- If a bearer token is sent it must be valid: `ACCESS_TOKEN_EXPIRED` here means refresh, as anywhere else.
- `LINK_GONE` means expired, node in the trash, or link paused (its creator is disabled or lacks `read`). Show one
  clear "this link no longer works" page. A revoked link, or one whose node was deleted for good, is `NOT_FOUND`.
- **Link archives** live only under `/public/links/{token}/archives/…`; poll and download them there.
- **The creator's view:** `Link.status` is `active`, `expired`, `nodeInTrash` or `paused`; show it in the list of links.

## Concurrent edits and bulk actions

- **Until phase 5:** bulk actions (delete or move 50 items) send single requests in parallel with a
  concurrency limit (around 6) and report per-item results.
- **Phase 5:**
  - Send bulk actions to `POST /batch`.
  - Render `successes` and `failures` separately; each item has its `index`, `op` and `nodeId`.
  - The overall `reason` (`BATCH_COMPLETED`, `BATCH_PARTIAL`, `BATCH_FAILED`) picks the summary message;
    `BATCH_FAILED` arrives as an error whose `data` holds the results.
  - Split selections larger than 500 into several batches. A batch is not idempotent: after a timeout, refetch the
    folder instead of resending.
- **Phase 5, `If-Match`:** send the node's `etag` field (not the download `ETag` header) on rename, move and trash:
  quoted in the `If-Match` header, bare in a batch operation's `ifMatch`. On `PRECONDITION_FAILED`, refetch the node, show what changed, and let the user decide. Never retry blindly.

## Lists

- **Cursor pagination:** pass `nextCursor` back as `cursor` until it is `null`, with the same `sort` and `order`.
  Changing the sort means starting again without a cursor. Infinite scroll or a "load more" button both work;
  never guess page numbers.
- **Order:** folder listings always put folders first (sorted by name, in the requested `order`), whatever `sort` is. Search
  results come best match first, the trash most recently deleted first, links newest first. Do not re-sort on the client.
- **Filters** (folder listing, shared-folder listing and search: the same parameters): send them with every page, like `sort`; changing any of
  them means starting again without a cursor. Never filter a listing on the client: a page holds only part of the folder.
  Show `total` as the number of results; `folderCount`/`fileCount` describe the folder and ignore filters. Use the
  node's `kind` for icons and labels instead of mapping `mimeType` yourself. With a size filter, folders disappear
  (they have no size); say so in the UI. Keep a filter hidden until the backend serves it (see `docs/roadmap.md`).

## Edge cases (first verification)

- **Session restore:** show the login only when `/auth/refresh` answers 401. On a network error or 5xx, show "cannot reach
  the server" and retry. On `/s/{token}`, a 401 means continue anonymously.
- **A refresh whose response was lost:** retry it at once, and only within 30 seconds; never with a longer backoff.
- **`UNAUTHENTICATED` on an ordinary call:** try one refresh; if that fails, show the login.
- **New-password forms** (`/me/password`, the admin's reset, creating a user): ask for the new password twice and compare
  the two before sending; the API takes one value. The check guards against a typo nobody can see under the dots, and
  only the form can make it: the server would only compare two copies the client made.
- **After `PASSWORD_CHANGED`:** refetch every listing, node and archive on screen (old signed URLs are invalid) and warn
  that downloads through old URLs stop.
- **Logout:** clear in-memory state at once and retry `POST /auth/logout` until `LOGGED_OUT`; if it cannot be confirmed,
  say the browser may still be logged in. Warn about active uploads and stop them without `DELETE`: they stay on the account and come back through
  `GET /uploads`. Keep the queue paused if the same account logs in again; discard it for another account. Key stored
  archive IDs by account ID and clear them at logout. Do the same on `SESSION_REVOKED`.
- **Non-idempotent `POST` with a lost response:** never resend blindly. Folder: note the parent's names before creating; after a lost
  response, reuse only a folder that was not there before, named the requested name or `name (n)`. Upload: check
  `GET /uploads` (same fixed filename, `parentId`, length) and resume or cancel. Link: refetch `GET /links`. Archive: check `GET /archives` (an archive with the name the server gives it and a `createdAt` after
  the request is the lost one) and send it again only if none is listed (link archives are deduplicated anyway). After a lost
  `DELETE`, treat `NOT_FOUND` (or `UPLOAD_GONE` with `uploadState: cancelled`) as done; after a lost `/me/password`, do not
  resend: say the change may have applied and try the new password first; after a lost node `PATCH`, `GET` the node and compare before resending.
- **Destination gone before the upload starts** (`POST /uploads` → `NOT_FOUND` on the destination): mark the file
  "destination folder deleted" and offer to upload it into the root folder; never drop it silently.
- **`sha256`:** hash in a Web Worker (streamed) before the tus `POST`, showing "checking file"; skip it for very large
  files or slow devices (resume then relies on `lastModified`).
- **Pending archives survive reloads:** keep their IDs (and link token for link archives) with `expiresAt` in local
  storage and resume polling; `NOT_FOUND` means expired or deleted. Over 1000 items (counted after dropping nested nodes), archive
  the parent folder only when the selection is the whole folder; otherwise explain the limit.
- **`Paco-Upload-State` on `HEAD` 410:** `cancelled` → do not restart (it was cancelled on purpose); `expired` → restart if
  the file is still available; `discarded` → treat as `UPLOAD_CONTENT_MISMATCH`. A listed upload with `offset == length`
  needs no file: `HEAD` it; while `Paco-Upload-State: finishing`, wait `Retry-After` and `HEAD` again; otherwise send
  the empty `PATCH`. Never cancel it to upload again.
- **Before an upload:** refuse files larger than `maxFileSizeBytes`. Resume a paused-for-write upload when `/me` shows `write` again.
- **The open folder disappears** (`NOT_FOUND`) or a deep link is a file (`NOT_A_FOLDER`): go to the nearest existing
  ancestor or the root and say why.
- **Thumbnails pending:** refetch only the pending items (`GET /nodes/{nodeId}`) with a growing interval while visible.
- **After a local change:** refetch from the first page (or insert with
  `Intl.Collator('und', {numeric: true, sensitivity: 'base'})` as an approximation of `sort=name`; for other sorts, always
  refetch).
- **Selections:** drop selected nodes whose ancestor is also selected before trashing, moving or archiving.
- **Recipient pages:** on `LINK_PASSWORD_REQUIRED` or `LINK_LOGIN_REQUIRED` mid-browse, drop `access` and start again
  from `GET /public/links/{token}`.
- **Who sees what:** write-only users can still list and revoke their links and delete their archives; read-only users
  do not see the trash.
- **Usernames:** trim and lowercase before login and account creation. **Search:** trim `q`, and do not search when empty.
- **Name fixing order:** NFC → replace unpaired surrogates (`toWellFormed()`), forbidden and control characters → truncate to 255 bytes (keeping the extension)
  → strip trailing dots and spaces → reserved names (then re-check 255 bytes) → empty name. Apply the same to folder names in dropped trees.
- **`httpsRequired`:** the app was opened over plain HTTP; tell the user to use the https address.
- **`GET /server` fails at start-up:** show "server unreachable" and retry; do not start uploads without its limits.
- **Development:** the Vite dev server proxies only `/api/v1` to the backend, so the app and the API share one origin
  and the refresh cookie works; `/s/{token}` is a client-side route of the app itself. The API sends no CORS headers.
  In production the reverse proxy does the same: `/api/v1` to the backend, everything else to the app's static files,
  with every unknown path falling back to `index.html`.

## Edge cases (second verification)

- **tus-js-client defaults must be overridden:**
  - it treats offset = length on resume as success: in `onSuccess`, require `Paco-Node-Id` on `lastResponse`; if it is
    missing, `HEAD`: with `Paco-Upload-State: finishing` wait `Retry-After` and `HEAD` again, otherwise send an empty `PATCH`.
    The final `PATCH` may also answer 204 without `Paco-Node-Id` while finishing runs: poll `HEAD` the same way. Never mark
    a file done without a node ID;
  - in `onShouldRetry`, read the `reason` from the body: retry only network errors, `UPLOAD_OFFSET_MISMATCH`,
    `STORAGE_UNAVAILABLE` (after `Retry-After`) and `ACCESS_TOKEN_EXPIRED` (after a refresh). Never retry
    `UPLOAD_CONTENT_MISMATCH`, `NOT_A_FOLDER`, `NOT_FOUND`, `UPLOAD_GONE`, `QUOTA_EXCEEDED`, `FILE_TOO_LARGE` or `STORAGE_FULL`;
  - when a resume `HEAD` answers 404 or 410, do not let it create a new upload: handle `Paco-Upload-State` yourself;
  - set `parallelUploads: 1` and `uploadDataDuringCreation: false`; `retryDelays` ignore `Retry-After`, so wait for it
    yourself; give up after a bounded number of network retries and show "cannot reach the server". Resume with
    `findPreviousUploads()` and `resumeFromPreviousUpload()`. Verify all of this against the installed version.
- **One driver per upload:** take the Web Lock per fingerprint before the `POST`, not only per URL, so two tabs never
  create the same upload. Leave out of the recovery list any upload whose `url` is in local tus storage or held by a lock.
- **Recovery matching:** compare `Upload.filename` with the picked file's name after the name-fixing rules, and require
  `parentId` to match the chosen destination.
- **The queue after a reload:** persist it in IndexedDB (with `File` handles where the browser allows it); otherwise show
  the unfinished items and ask the user to re-pick them. For a dropped tree, persist the mapping from relative path to
  folder ID; when the same tree is dropped again, offer to continue into the existing folders and skip finished files.
- **Recipient pages and sessions:** on `/s/*`, after `SESSION_REVOKED` or a failed refresh, drop the bearer and restart from
  `GET /public/links/{token}` anonymously; show the login only if `requiresLogin`.
- **`sha256`:** use an incremental WASM hash (for example hash-wasm) over `File.slice()` chunks; `SubtleCrypto` cannot
  stream. Skip it above a size you choose (for example 4 GB) on slow devices.
- **Counting characters:** count code points after NFC (`[...s.normalize('NFC')].length`), never `.length`; never trim
  passwords; truncate names at a grapheme-cluster boundary (`Intl.Segmenter`).
- **`Upload-Expires`** is an HTTP-date (`Fri, 25 Dec 2026 21:40:00 GMT`); `Upload.expiresAt` is RFC 3339, or null once all
  bytes have arrived (the upload then no longer expires).
- **Small UI rules:** Offer Retry (a new
  archive) after `ARCHIVE_STORAGE_FULL` without `maxSizeBytes`, after `STORAGE_UNAVAILABLE`, and after `INTERNAL_ERROR` (show its `requestId`); for `STORAGE_FULL` and
  `ARCHIVE_SOURCE_UNREADABLE`, "contact the admin". Never delete an archive right after navigating to it (the browser may still need `Range`). Show indeterminate
  progress when `progress.totalBytes` is 0. Re-check `account.permissions` on every `TOKENS_REFRESHED` and on returning to
  the foreground; resume uploads paused for `write` when it is back.
