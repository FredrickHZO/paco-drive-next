# Frontend first slice Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the frontend foundations: the shared component library `@paco/ui`, the platform-free
`@paco-drive/core` and the Drive web app. The app covers everything the backend serves today: sign in, the session,
browsing folders, creating, renaming and moving folders, the account pages and administration.

**Architecture:** One npm workspace in `/frontend` with three packages. `@paco/ui` holds the generic components of
the owner's product suite, built on React Aria, and knows nothing about files. `@paco-drive/core` holds the API types,
the client, the session, rules and formatting; it uses no React and no DOM, so the native app can reuse it.
`@paco-drive/web` is the Vite SPA that uses both. The two libraries are consumed as TypeScript source through the
workspace, with no build step of their own until `@paco/ui` moves to its own repository.

**Tech Stack:** Node 26 / npm 11 workspaces, TypeScript (strict), React 19, Vite, React Aria Components,
TanStack Router (code-based routes), TanStack Query, Zustand, React Hook Form, react-intl, CSS Modules,
`@fontsource/ibm-plex-sans` and `@fontsource/ibm-plex-mono`, Biome. Pin each dependency to the exact latest stable
version on the day the step is executed.

**Spec:** `docs/implementation/frontend-architecture.md` (structure, layers, recipe and naming; binding) and
`DESIGN.md` (tokens and component rules; binding). Also: the design-system document
(`.impeccable/mocks/boards/paco-drive-design-system.html`, every screen at three widths), `PRODUCT.md`,
`docs/implementation/frontend.md` and the contract `docs/api/paco-drive.v1.openapi.yaml`.

Paths below are relative to `frontend/`.

## Global Constraints

- **Structure:** every file goes where `frontend-architecture.md` says and follows the component recipe (a folder
  with `Xxx.tsx`, `Xxx.module.css` and `index.ts`). Patterns with several regions are compound components. A "recipe
  folder" below means exactly those three files.
- **Build only what the backend serves** (`docs/roadmap.md`): no uploads, files, downloads, trash, links, search or
  preview in this slice. Their navigation entries, buttons and menu items are not shown at all. They arrive with
  their feature, never as disabled placeholders and never with mock data.
- **No code generators:** types, client, routes and messages are hand-written. TanStack Router uses **code-based**
  routes, because its file-based plugin generates code. Lingui and OpenAPI generators are excluded.
- **No tests** until the owner asks. A step is verified when `npm run check` (types and Biome) and `npm run build`
  are both clean, and the screens match the design document in the browser at 1440, 834 and 390px.
- **Stop at the end of every task** and show the result. **No commits** until the owner says so; push after each
  approved commit.
- **Never stop a process you did not start.** If port 5173 or 8080 is busy, ask the owner.
- **Everything in English:** code, comments and message keys. User-facing text goes only through react-intl, in
  `en.json` and `it.json`.
- **Libraries stay pure.** `@paco/ui` never imports from `@paco-drive/*` and holds no messages: every text comes
  through props. `@paco-drive/core` never imports React, the DOM, `window` or `localStorage`; `fetch` and `Intl` are
  allowed, since both exist in React Native.
- **Every value comes from a token** in `tokens.css` (from `DESIGN.md`). Square corners, no dark mode, and no
  shadows except on menus, dialogs and toasts (`0 2px 6px rgba(0,0,0,.3)`).
- **Sizes:** binary units, 1 GB = 2^30 bytes, formatted with `Intl.NumberFormat` in the active locale.
- **Session:** the access token lives in memory only. The refresh token travels only as the `HttpOnly` cookie
  (`refreshTokenTransport: "cookie"`), and requests go with `credentials: "include"`.

## Review Focus

- **A reload while signed in** must land on the same page, not on sign in: `POST /auth/refresh` runs before the first
  route renders (Task 6).
- **Two requests getting `ACCESS_TOKEN_EXPIRED` at once** must trigger one refresh, not two (Task 5, single-flight).
- **A folder deleted or moved while it is open,** or a stale URL: the page shows "not found", never a crash, and
  the breadcrumb never shows stale ancestors (Task 7).
- **A name that already exists, or one Windows refuses,** when creating or renaming: the server auto-renames or
  answers `VALIDATION_FAILED`. The user must see the final name, or the broken rule on the field (Task 8).
- **The admin changing a user's permissions or disabling them mid-session:** the next request gets `SESSION_REVOKED`
  or a permission error, and the app reacts as `frontend.md` says (Tasks 5 and 6).

## Decisions taken in this plan (for the owner's review)

- **Packages:** `@paco/ui`, `@paco-drive/core` and `@paco-drive/web`, in `ui/`, `core/` and `web/`.
- **React Aria Components** (the unstyled component package) rather than the lower-level hooks: less code for the
  same behaviour. Our CSS Modules style them through their `data-*` state attributes.
- **The personal accent** is a `data-accent` attribute on `<html>`, with one block per accent in `tokens.css`. The
  library exports `AccentEnum`; the web app stores the choice.
- **A component gallery** at `/_gallery`, registered only when `import.meta.env.DEV`. It shows each component in
  every state for the owner's reviews and is excluded from production.
- **Appearance shows only the settings that already have an effect:** colour, folder tiles, recent folders, space
  used and language. Default file view and density arrive with the file list.

---

### Task 1: The workspace and its tooling

**Files:**
- Create: `package.json` (private, `workspaces: ["ui", "core", "web"]`, scripts `dev`, `check`, `build`, `format`), `tsconfig.base.json` (strict, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`, ES2023, bundler resolution), `biome.json`
- Create: `ui/package.json`, `ui/tsconfig.json`, `ui/src/index.ts`
- Create: `core/package.json`, `core/tsconfig.json`, `core/src/index.ts`
- Create: `web/package.json`, `web/tsconfig.json`, `web/vite.config.ts`, `web/index.html`, `web/src/main.tsx`
- Modify: `../CLAUDE.md` (the frontend line; add `docs/implementation/frontend-architecture.md` to "Read before working")

- [ ] **Step 1:** Write the files.
  - Each package exports its `src/index.ts` as source (`"exports": {".": "./src/index.ts"}`).
  - `vite.config.ts` proxies `/api` to `http://localhost:8080`, so the app and the API share one origin.
  - CSS Modules are named `[name]_[local]` in development, so class names stay readable.
- [ ] **Step 2: Verify:** `npm install && npm run check && npm run build` is clean, and `npm run dev` serves an
  empty page at `http://localhost:5173`.
- [ ] **Step 3:** Stop for review.

### Task 2: `@paco/ui` foundations, layout and the first components

**Files:**
- Create: `ui/src/foundations/tokens.css`: every token in `DESIGN.md`, plus one `[data-accent="persimmon"|"rust"|"plum"|"petrol"|"moss"]` block each, redefining `--interactive`, `--button-primary`, `--button-primary-hover`, `--link-primary`, `--highlight`, `--focus` and `--border-interactive`
- Create: `ui/src/foundations/base.css` (box-sizing, body type `body-01`, Plex through `@fontsource`, reduced motion)
- Create: `ui/src/foundations/accents.ts`: `export enum AccentEnum { Evergreen = "evergreen", Persimmon = "persimmon", Rust = "rust", Plum = "plum", Petrol = "petrol", Moss = "moss" }`
- Create: `ui/src/foundations/icons/` (`Icon.tsx`; `paths.ts` with the document's icon set as the `IconName` union; `index.ts`)
- Create recipe folders: `ui/src/layout/stack/`, `ui/src/layout/inline/`, `ui/src/layout/grid/`
- Create recipe folders: `ui/src/components/button/`, `ui/src/components/text-field/`, `ui/src/components/number-field/`
- Modify: `ui/src/index.ts`
- Create: `web/src/dev/Gallery.tsx` (development only, rendered from `main.tsx` until the router exists)

**Interfaces:**
- Produces:
  - `Stack({ gap: SpaceToken, children })`, `Inline({ gap, align?, justify?, wrap? })` and `Grid({ columns: { sm, md?, lg? }, gap })`, where `SpaceToken` is `"01"` to `"12"`;
  - `Button({ kind: "primary"|"secondary"|"tertiary"|"ghost"|"danger", size?: "sm"|"md"|"lg", icon?: IconName, ...RAC ButtonProps })`;
  - `TextField({ label, helper?, error?, type?: "text"|"password", ...RAC TextFieldProps })` and `NumberField({ label, unit?, helper?, error?, ...RAC NumberFieldProps })`;
  - `Icon({ name: IconName, size?: 16|20|24|32 })` and `AccentEnum`.

- [ ] **Step 1:** Write the files.
  - Buttons are 48, 40 and 32px high, with the label left and the icon right.
  - A field is a gray fill with a 1px bottom rule. An error adds a 2px crimson ring, a warning icon and the message
    below.
- [ ] **Step 2: Verify:** `npm run check && npm run build`. The gallery shows every button kind, size and state and
  every field state, and switching `data-accent` in the gallery recolours them.
- [ ] **Step 3:** Stop for review.

### Task 3: `@paco/ui` controls, overlays and feedback

**Files:**
- Create recipe folders: `ui/src/components/checkbox/`, `switch/`, `segmented-control/`, `select/`, `tag/`, `progress-bar/`, `swatch-picker/`
- Create: `ui/src/patterns/dialog/` (`Dialog.tsx`, `DialogHeader.tsx`, `DialogBody.tsx`, `DialogActions.tsx`, `Dialog.module.css`, `index.ts`)
- Create: `ui/src/patterns/menu/` (`Menu.tsx`, `MenuItem.tsx`, `MenuSeparator.tsx`, `Menu.module.css`, `index.ts`)
- Create: `ui/src/patterns/toast/` (`ToastRegion.tsx`, `toastQueue.ts`, `Toast.module.css`, `index.ts`)
- Create recipe folder: `ui/src/patterns/notification/`
- Modify: `ui/src/index.ts`, `web/src/dev/Gallery.tsx`

**Interfaces:**
- Produces:
  - `Dialog` with `.Header({ context?, title })`, `.Body` and `.Actions`, opened through RAC `DialogTrigger`; below 672px it rises from the bottom edge;
  - `Menu` with `.Item({ icon?, shortcut?, tone?: "danger" })` and `.Separator`;
  - `toast.show({ title, body?, tone?: "neutral"|"error"|"success", persist?, actions? })` and `<ToastRegion />`. Error toasts persist; the others leave after 8000 ms;
  - `Notification({ tone: "error"|"warning"|"success"|"info", title, children, onClose? })`;
  - `Checkbox`, `Switch`, `SegmentedControl`, `Select`, `Tag({ tone: "gray"|"green"|"accent"|"yellow" })`, `ProgressBar({ value, tone? })`;
  - `SwatchPicker({ label, options: { id, name, colour, highlight }[], ...RAC RadioGroupProps })`.

- [ ] **Step 1:** Write the files.
- [ ] **Step 2: Verify:** `npm run check && npm run build`. In the gallery, every overlay opens and closes with the
  mouse, with the keyboard (Tab, arrows, Esc) and at 390px.
- [ ] **Step 3:** Stop for review.

### Task 4: `@paco/ui` page patterns

**Files:**
- Create: `ui/src/patterns/app-frame/` (`AppFrame.tsx` with `.Header`, `.Line`, `.Side` and `.Content`; below 1056px the side column becomes a drawer)
- Create: `ui/src/patterns/app-header/` (`AppHeader.tsx` and `Wordmark.tsx`: dark, 48px; symbol and wordmark, wordmark only below 672px; product name by prop)
- Create recipe folders: `ui/src/patterns/side-nav/` (items with an optional badge, footer slot), `ui/src/patterns/save-bar/`, `ui/src/patterns/empty-state/`, `ui/src/patterns/status-page/`
- Create: `ui/src/patterns/page-header/` (`PageHeader.tsx` with `.Crumbs`, `.Back`, `.Title`, `.Meta` and `.Actions`)
- Create: `ui/src/patterns/link-tile/` (compact 64px and large 144px; icon, title, subtitle, arrow, bottom progress slot)
- Create: `ui/src/patterns/settings-row/` (`SettingsRow.tsx` with `.Text` and `.Controls`; stacked on phones)
- Create: `ui/src/foundations/breakpoints.ts` (672, 1056, 1312, 1584), `ui/src/foundations/media.css` (the same as `@custom-media`), `ui/src/foundations/useBreakpoint.ts` (`"sm"|"md"|"lg"|"xlg"|"max"`)
- Modify: `ui/src/index.ts`, `web/src/dev/Gallery.tsx`

- [ ] **Step 1:** Write the files. The vertical alignment rule from `DESIGN.md` applies: the first navigation
  indicator lines up with the content's first cap line.
- [ ] **Step 2: Verify:** `npm run check && npm run build`. A gallery page assembles a full frame from these parts
  only, with no CSS of its own, and matches the document at 1440, 834 and 390px.
- [ ] **Step 3:** Stop for review.

### Task 5: `@paco-drive/core`

**Files:**
- Create: `core/src/api/` (`envelope.ts`; `page.ts`; `codes.ts` with the `reason` union from `x-paco-codes`; `PacoApiError.ts`; `NetworkError.ts`; `client.ts`)
- Create: `core/src/server/` (`types.ts`, `endpoints.ts`) and `core/src/auth/` (`types.ts`, `endpoints.ts`, `session.ts`)
- Create: `core/src/account/` (`types.ts`, `values.ts`, `selectors.ts`, `endpoints.ts`, `password.ts`) and `core/src/nodes/` (`types.ts`, `values.ts`, `selectors.ts`, `endpoints.ts`, `names.ts`)
- Create: `core/src/admin/` (`types.ts`, `endpoints.ts`, `quota.ts`) and `core/src/format/bytes.ts`
- Modify: `core/src/index.ts`

**Interfaces:**
- Produces:
  - `createClient({ baseUrl, getAccessToken: () => string | null, onAccessTokenExpired: () => Promise<boolean> }): ApiClient`.
    An envelope returns `data` or throws `PacoApiError { code, reason, message, requestId, details?, errors?, data? }`.
    A response without `X-Request-Id`, or an error body that is not the envelope, throws `NetworkError`.
  - One endpoint function per operation, named exactly after the contract's `operationId`, for: server info, login,
    refresh, logout, me, password change, spaces list, node with ancestors, children listing, folder creation, node
    update, and the admin users and settings operations.
  - `createSession(client): Session`, with:
    - `restore(): Promise<Account | null>`;
    - `signIn(username, password): Promise<Account>`;
    - `signOut(): Promise<void>`;
    - `account` and `subscribe(listener)`.

    The refresh is one single-flight promise shared by every request. `SESSION_REVOKED` clears the session and
    notifies the listeners with `{ cause }`.
  - Rules and formatting:
    - `nodeNameProblem(name): NodeNameRule | null`;
    - `passwordProblem(password): "minCharacters" | null`, with 12 characters at least;
    - `gbToBytes` and `bytesToGb`, with 1 GB = 2^30 bytes;
    - `formatBytes(bytes, locale)`, in base 1024 with one decimal from KB up.

- [ ] **Step 1:** Write the types by hand from the contract, with `Node` as a discriminated union on `type`.
  - For now only `FolderNode` has members: file fields arrive with U5.
  - The `ACCESS_TOKEN_EXPIRED` retry happens once per request.
  - Server time comes from the `Date` header.
- [ ] **Step 2: Verify:** `npm run check` is clean, and `grep -rE "react|window|document|localStorage" core/src`
  finds nothing.
- [ ] **Step 3:** Stop for review.

### Task 6: The web app: providers, language, preferences, sign in

**Files:**
- Create: `web/src/app/App.tsx`, `web/src/app/api.ts`, `web/src/app/config.ts`, `web/src/vite-env.d.ts`
- Create: `web/src/app/router.tsx` (the code-based route tree of `frontend-architecture.md`: the root with the start-up checks, `/sign-in`, and the signed-in layout route with `/`, `/folders/$folderId`, `/account`, `/account/appearance` and the lazy `/admin/users`, `/admin/users/new`, `/admin/users/$userId`, `/admin/settings`; `/_gallery` lazy and in development only)
- Create: `web/src/shared/i18n/` (`messages/en.json`, `messages/it.json`, `messageKeys.ts`, `locale.ts`, `useFormatBytes.ts`)
- Create: `web/src/shared/errors/` (`reasons.ts`, mapping each `reason` and validation `rule` to a message key; `useErrorMessage.ts`)
- Create: `web/src/shared/preferences/preferences.ts` (Zustand `persist` under `paco-drive.preferences`: `accent`, `language`, `folderTiles: FolderTilesEnum`, `showRecents`, `showSpaceUsed`, `recentFolderIds`)
- Create: `web/src/features/auth/` (`pages/SignInPage.tsx`, `queries.ts`, `useSession.ts`)
- Create: `web/src/features/status/pages/` (`ServerUnreachablePage.tsx`, `UpdateRequiredPage.tsx`, `NotFoundPage.tsx`, `ErrorPage.tsx`)
- Modify: `web/src/main.tsx`

- [ ] **Step 1:** Write the files. Start-up runs `getServer()`:
  - a different major `apiVersion` shows UpdateRequiredPage;
  - a `NetworkError` shows ServerUnreachablePage, retrying every 30 s;
  - otherwise `session.restore()` runs, then the router renders.

  Then:
  - Signed-out users go to `/sign-in?next=<path>`.
  - The language is the stored one; otherwise `it` when the browser prefers Italian, and `en` in every other case.
    It sets `<html lang>`.
  - The accent sets `<html data-accent>`.
  - Sign in shows `ACCOUNT_DISABLED`, wrong credentials, `RATE_LIMITED` with its wait, and the cause of a
    `SESSION_REVOKED`.
- [ ] **Step 2: Verify** with the backend running:
  - sign in;
  - a reload stays signed in;
  - a wrong password shows the message;
  - stopping the backend shows the unreachable page;
  - an Italian browser shows Italian.
- [ ] **Step 3:** Stop for review.

### Task 7: The frame and browsing folders

**Files:**
- Create: `web/src/frame/DriveFrame.tsx` (rendered once by the signed-in layout route and kept mounted; AppFrame and SideNav with My drive, recent folders when `showRecents`, space used when `showSpaceUsed`)
- Create: `web/src/frame/AccountMenu.tsx` (a dropdown on desktop and tablet, inside the page on phones)
- Create: `web/src/features/drive/queries.ts` (`rootFolderQuery()`, `folderQuery(id)` with the node and its ancestors, and `childrenQuery(id, sort)` as an infinite query deduplicated by ID; the route loaders and FolderPage use the same factories)
- Create: `web/src/features/drive/pages/FolderPage.tsx`
- Create recipe folder: `web/src/features/drive/components/folder-tiles/` (a LinkTile per folder with `folderCount` and `fileCount`, compact or large; "Show all folders" after two rows)
- Create recipe folder: `web/src/features/drive/components/sort-control/` (`name` and `modifiedAt`, ascending and descending, kept in the URL search params)
- Create: `web/src/features/drive/recentFolders.ts` (the last `RECENT_FOLDERS_MAX = 5` folders opened on this device) and `web/src/features/drive/search.ts` (`folderSearch`: `sort`, `order`, validated against `SortFieldEnum`)
- Modify: `web/src/app/router.tsx`, the message files

- [ ] **Step 1:** Write the files.
  - The root folder's title is the account's display name.
  - The breadcrumb comes from the ancestors. Below 672px a back link replaces it.
  - `NOT_FOUND` shows NotFoundPage, and an expired cursor (`query.cursor`) reloads the list without it.
  - An empty folder shows the empty state, without Upload until uploads exist.
- [ ] **Step 2: Verify:** browse a few levels at 1440, 834 and 390px. Then check:
  - a sort change stays in the URL;
  - more than one page of children loads on scroll;
  - a deleted folder's URL shows "not found".
- [ ] **Step 3:** Stop for review.

### Task 8: Folder actions

**Files:**
- Create: `web/src/features/drive/dialogs/` (`NewFolderDialog.tsx`, `RenameDialog.tsx`, and `move-dialog/` with the folder picker: its own breadcrumb, the current folder disabled, "New folder here")
- Create recipe folder: `web/src/features/drive/components/folder-menu/` (Open, Rename, Move; only with `write`)
- Create: `web/src/shared/forms/applyServerErrors.ts` (maps `errors[].field` JSON Pointers onto React Hook Form fields; returns true when every error found a field)
- Modify: `web/src/features/drive/queries.ts` (`useCreateFolder`, `useRenameNode`, `useMoveNode`), `web/src/features/drive/pages/FolderPage.tsx`, the message files

- [ ] **Step 1:** Write the files with React Hook Form; `nodeNameProblem` validates before sending.
  - When the server auto-renames, a toast says "Created as “X (1)”".
  - `NESTING_LIMIT_EXCEEDED`, a move into the folder itself or one of its descendants, and the other contract
    reasons each get their own message.
  - Success invalidates the affected lists.
- [ ] **Step 2: Verify:**
  - a duplicate name is renamed;
  - a name with `:` is refused on the field;
  - a move into a child is refused with its message;
  - a read-only account sees no actions.
- [ ] **Step 3:** Stop for review.

### Task 9: My account and Appearance

**Files:**
- Create: `web/src/features/account/pages/` (`MyAccountPage.tsx`, `AppearancePage.tsx`)
- Create: `web/src/features/account/components/` (recipe folders `account-frame/` and `change-password-form/`)
- Create: `web/src/features/account/queries.ts`
- Modify: `web/src/app/router.tsx`, the message files

- [ ] **Step 1:** Write the pages from SettingsRow, SwatchPicker, SegmentedControl and Switch only.
  - My account shows name, username, permissions and space used, read-only.
  - The password change asks for the current password and the new one twice; mismatches are caught before sending.
    After success it says that other devices were signed out.
  - Appearance applies each change at once. "Reset to default" restores Evergreen, compact tiles, recents off,
    space used on and the browser language.
- [ ] **Step 2: Verify:**
  - a new accent recolours buttons, links and selection at once, while status colours stay;
  - the password change works;
  - the language switches without a reload.
- [ ] **Step 3:** Stop for review.

### Task 10: Administration

**Files:**
- Create: `ui/src/patterns/table/` (a generic RAC table with `.Header`, `.Row` and `.Cell`; below 672px rows collapse to two lines)
- Create: `web/src/features/admin/pages/` (`UsersPage.tsx`, `NewUserPage.tsx`, `UserPage.tsx`, `SettingsPage.tsx`)
- Create: `web/src/features/admin/components/` (recipe folders `admin-frame/` and `users-toolbar/`: search, permission filter, sort, tabs with counts)
- Create: `web/src/features/admin/dialogs/ResetPasswordDialog.tsx` and `web/src/features/admin/queries.ts`
- Modify: `ui/src/index.ts`, `web/src/app/router.tsx`, `web/src/frame/AccountMenu.tsx` (the Administration entry), the message files

- [ ] **Step 1:** Write the files.
  - Administration is only for `role: admin`; others get NotFoundPage.
  - Users are filtered in the browser over every page of `listUsers`.
  - The quota is in GB and cannot go below `usedBytes`; the server's errors land on their fields.
  - The admin's own account shows unlimited storage and none of the controls the contract forbids on it.
  - "Delete account" waits for `DELETE /admin/users/{userId}`.
  - Settings shows the trash retention (1–365 days) and the server facts from `GET /server`.
- [ ] **Step 2: Verify:**
  - create a user;
  - edit their quota and permissions;
  - disable and re-enable them;
  - reset their password: their session in another browser ends;
  - change the trash retention.
- [ ] **Step 3:** Record what this slice made live, in `docs/roadmap.md` or a separate file as the owner decides.
  Stop for review.
