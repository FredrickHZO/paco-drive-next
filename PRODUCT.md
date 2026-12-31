# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

A native mobile app is the planned next step. The web app should stay compatible with that path (for example, a backend API that a native client can also use).

- **Responsive:** the web app is fully usable on phones, tablets and desktops, independently of the native app.
- **Languages:** Italian and English, through proper internationalisation (no hard-coded user-facing text; locale-aware
  dates, numbers and sizes; plural rules). The user picks the language; the browser's language is the default.

## Stack

React single-page application built with Vite, served as static files by the reverse proxy. Backend: Java + Quarkus with PostgreSQL (see `docs/implementation/backend-architecture.md`).

## Users

The owner, their family, and guests on the home network. This is a small, trusted, private group, not the public.

- **Owner (admin):** runs the server and manages every account; the content of other people's spaces stays theirs.
- **Family and guests:** each has their own private space. Their quota and read/write permissions are set by the admin.

## Product Purpose

Paco Drive is a self-hosted file storage and drive app that runs on the LAN. This project is a complete rewrite of the existing Paco Drive, both frontend and backend.

Success means it is reliable: files are always there, uploads and downloads finish, and nothing gets lost. It should also be pleasant enough that family and guests use it without help.

## Positioning

It is private and runs on the household's own hardware and network, with no third-party cloud. Access is scoped to the people in the household and their guests.

## Operating Context

- Runs on the LAN; users reach it from devices on the home network.
- Today it is used from browsers. A native mobile app will follow.
- The current Paco Drive is the incumbent. Treat its frontend as an anti-reference.

## Capabilities and Constraints

The API contract is `docs/api/paco-drive.v1.openapi.yaml` (OpenAPI 3.1). It is the source of truth for behaviour.

- **One admin (the owner):** unlimited storage in their own space. Other spaces are private to their owners: the admin
  can neither see nor change their files, folders, trash or links, because a drive can be personal. The admin creates and deletes accounts, resets passwords, sets each account's quota, and can change each account's permissions at any time.
  - The API stores quotas in bytes. The UI shows GB, where 1 GB = 2^30 bytes.
- **Users:** each has one private space with a quota and can change their own password. Every account can list its own space and has at least one permission:
  - `read`: download, preview, thumbnails, ZIP archives and creating download links.
  - `write`: upload, create folders, rename, move, move to the trash and manage the trash. A write-only user still sees listings but cannot download.
  - `read+write`: everything.
  - "Guests" are simply users with restricted permissions and quota.
- **Uploads are always visible:** the user always sees, on any device, the uploads in progress with their percentage updated in real time; hiding the panel never hides them. Downloads are left to the browser: straight to disk, resumable, never buffered by the app.
- **Uploads never get lost:** if the destination folder is moved to the trash during an upload, the file goes to the root folder. Unfinished uploads belong to the account and can be listed, resumed or cancelled from any device.
- **Dropping a folder** whose name already exists creates a new one (`Vacanze (1)`); folders are never merged.
- **Download links that require login** work for any enabled account, whatever its own permissions. If the link's creator is disabled or loses `read`, their links pause and resume when it is restored.
- **Names:** every name must work on Windows, macOS and Linux. Names that differ only in case count as the same.
- **First admin:** created once by the owner with a setup script run from the server shell; a forgotten admin password is reset the same way. There is no API for either, ever.
- **Files:** addressed by stable IDs. Name collisions are auto-renamed (`file (1).jpg`). Uploads are resumable (tus). Downloads are resumable and support streaming (HTTP Range). Folders download as ZIP.
- **Trash:** deleted items can be restored and are purged after 30 days (admin-configurable).
- **Download links:** to a file or folder. Login is required by default, and public only if the creator chooses so when creating the link. Expiry and password are optional, and links can be revoked.
- **Auth:** short-lived access tokens plus rotating refresh tokens, suitable for both the web and native apps. Before
  the drive is exposed outside the home network, sign-in moves to one identity service shared by the whole Paco suite,
  with passkeys, TOTP and recovery codes, and no way to reset another account's factors over the network (see
  `docs/roadmap.md`).
- **Network:** LAN only for now, but it should be safe to expose externally later.
- **Delivery phases** (`x-phase` in the contract):
  1. Core, including archives (folder and multi-file ZIP downloads).
  2. Download links.
  3. In-browser preview and search by name.
  4. Thumbnails.
  5. Batch operations and concurrent-change protection (`If-Match`). These are required, not optional.
- **API conventions:** every JSON response uses one envelope (`code` `PD-S-xxxx`/`PD-E-xxxx`, `reason`, `message`, `requestId`, plus `data` on success or `errors`/`details` on errors; `BATCH_FAILED` also carries `data`). The code catalog lives in the contract (`x-paco-codes`).
- **Reliability** is the top priority, ahead of features.
- **Storage (decided):** files are kept on disk by random ID under one bind-mounted directory, never by path; the database holds names and folders. No deduplication. Backups take database and files together.
- **Monorepo:** `/docs` (contract and documentation), backend, frontend and future apps.
- **Open decisions:** migration from the old app, how the setup scripts are written (that they run only from the server shell, with no API, is decided), the limits (file size, archive temp space, upload expiry) and native deep links (full list in `docs/implementation/backend.md`). Phone backup is not in scope yet.

## Brand Commitments

- Name: Paco Drive.
- Logo: a square with a "P" whose bowl is cut like a folder tab, white on the accent (accepted for now). Nothing is
  carried over from the old app.
- Visual system: `DESIGN.md` (formal, square, quiet; one accent, light theme only, no dark mode).
- **Personal appearance:** each person picks their accent from a fixed palette (Evergreen by default), the folder
  tile size, recent folders and space used in the side column, the default file view, density and language. These
  preferences are kept on the device, like the language; nothing is sent to the server. Status colours never change.

## Evidence on Hand

None yet. The old app's code and assets are not in this repository.

## Product Principles

1. Reliability over features: a smaller drive that never loses or corrupts files beats a bigger one that does.
2. Obvious to non-technical family and guests: no learning curve for the basics.
3. Access is explicit: every space is private, and each account can do only what the admin allows.
4. Built to outlive the rewrite: a clean, maintainable codebase and an API ready for a native client.
