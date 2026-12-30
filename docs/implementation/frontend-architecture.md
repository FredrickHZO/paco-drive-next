# Frontend architecture

Binding rules for the structure, layers, naming and style of the frontend. Read it before writing any frontend code.
`DESIGN.md` says how things look; this file says how the code is organised. If code and this file disagree, fix the
code, or change this file first with the owner's approval.

The goal: **screens are assembled, not written.** A page puts existing components together and has almost no CSS of
its own. A new component always follows the same recipe, so creating one is quick and reading one is predictable.

## Packages

One npm workspace in `/frontend`:

| Package | Folder | What it is | May import |
|---|---|---|---|
| `@paco/ui` | `frontend/ui` | The component library of the whole Paco suite: tokens, icons, components, patterns, layout | React, React Aria |
| `@paco-drive/core` | `frontend/core` | Drive's platform-free logic: API types and client, session, rules, formatting, and later the upload engine | nothing platform-specific (no React, no DOM, no `window`, no `localStorage`) |
| `@paco-drive/web` | `frontend/web` | The Drive web app | `@paco/ui`, `@paco-drive/core`, router, query, forms, intl |

`@paco/ui` never imports from `@paco-drive/*` and never contains Drive words (file, folder, upload, space). The
check: if a component's name or props mention a file, it belongs to the app.

## `@paco/ui`: four layers

```
ui/src/
  foundations/   tokens.css, base.css, fonts, accents.ts, icons/
  layout/        Stack, Inline, Grid, Columns: spacing and arrangement only
  components/    single-purpose controls: Button, TextField, Checkbox, Switch, Select, Tag, ProgressBar, Icon…
  patterns/      compositions of components: Dialog, Menu, Toast, Notification, PageHeader, SettingsRow, LinkTile,
                 Table, SaveBar, EmptyState, StatusPage, AppFrame, AppHeader, SideNav
  index.ts       the only public entry
```

Dependencies only point downwards: `patterns` → `components` → `layout` → `foundations`. A component never imports a
pattern, and a pattern never redefines what a component already does. If a pattern needs a button, it uses `Button`.

## The component recipe

Every component and pattern lives in its own folder, named after it, with the same three files:

```
components/button/
  Button.tsx          the component and its ButtonProps
  Button.module.css   its styles, tokens only
  index.ts            export { Button } and export type { ButtonProps }
```

- **One component per file, named exports only,** never `export default`.
- **Props are an `interface XxxProps`** next to the component. React Aria props are extended, not copied.
- **Behaviour comes from React Aria Components.** We write markup and CSS; focus, keyboard, Esc, outside press and
  screen-reader semantics are React Aria's. A component never reimplements them.
- **Styles use tokens only** (`var(--spacing-05)`, `var(--interactive)`). No raw colours, sizes or spacing, and no
  inline `style` except values computed at runtime, such as a progress width.
- **States are styled through React Aria's `data-*` attributes** (`[data-hovered]`, `[data-focus-visible]`,
  `[data-disabled]`, `[data-invalid]`), not with extra props.
- **Text comes through props.** The library has no messages. Labels, titles and errors are passed in already
  translated.
- **Variants are a typed union prop** (`kind: "primary" | "secondary" | …`) mapped to one CSS class each. No boolean
  piles (`primary`, `small`, `danger`).

### Patterns are compound components

A pattern with several regions exposes them as parts, so the caller composes it instead of passing a dozen props:

```tsx
<Dialog>
  <Dialog.Header context="In Holidays 2026" title="New folder" />
  <Dialog.Body>
    <TextField label="Folder name" />
  </Dialog.Body>
  <Dialog.Actions>
    <Button kind="secondary" slot="close">Cancel</Button>
    <Button kind="primary" type="submit">Create</Button>
  </Dialog.Actions>
</Dialog>
```

The same goes for `PageHeader` (`.Crumbs`, `.Title`, `.Meta`, `.Actions`), `SettingsRow` (`.Text`, `.Controls`),
`AppFrame` (`.Header`, `.Side`, `.Content`) and `Table`. Parts live in the pattern's folder, one file each, and are
attached in its `index.ts`.

### Layout is never hand-written in pages

Spacing between things comes from `layout`: `<Stack gap="07">`, `<Inline gap="03" align="end">`,
`<Grid columns={{ sm: 1, md: 2, lg: 4 }}>`. The `gap` values are the spacing tokens. Pages and feature components
therefore need a CSS module only for what is truly theirs.

## `@paco-drive/core`: what the native app will reuse

```
core/src/
  api/        client.ts, envelope.ts, page.ts, codes.ts, PacoApiError.ts, NetworkError.ts
  server/     types.ts, endpoints.ts
  auth/       types.ts, endpoints.ts, session.ts
  account/    types.ts, values.ts, selectors.ts, endpoints.ts, password.ts
  nodes/      types.ts, values.ts, selectors.ts, endpoints.ts, names.ts
  admin/      types.ts, endpoints.ts, quota.ts
  format/     bytes.ts, dates.ts
  index.ts
```

This package exists for one reason: the native app must not rewrite the client, the session or the rules.

- **It runs unchanged in a browser and in React Native,** so it touches no React, DOM or storage.
- **Folders follow the contract's tags,** because a contract change then touches exactly one folder: the types, the
  endpoint and the rule of that domain change together.
- **`endpoints.ts` names each function after its `operationId`.**
- **Rule files hold validation as plain functions** returning a rule name or `null`, so both apps show the same
  errors for the same input.

## `@paco-drive/web`: routes, state and features

### Surfaces and routes

The app has three surfaces, and the route tree reflects them, not the folders:

```
/                        root: start-up checks (server reachable, API version), no chrome
  /sign-in               the sign-in page
  (signed-in layout)     restores the session, renders DriveFrame once and keeps it mounted
    /                    My drive
    /folders/$folderId   a folder
    /account/...         My account, Appearance
    /admin/...           Administration (lazy: its code is downloaded only by the admin)
  /s/$token              download link pages (phase 2): no session, no DriveFrame, their own lazy bundle
```

- **Layout routes keep the frame alive.** The header, the transfer line and the side column belong to the signed-in
  layout route, so changing page never unmounts them. Uploads stay visible because of the route tree, not because of
  a trick in a component.
- **The URL is the state of a page.** Folder, sort, view, filters and search live in route params and typed search
  params. Reload, back, a bookmark and a link sent to someone all reopen the same view.
- **Routes load their data before rendering.** Each route's loader starts the queries of its page
  (`queryClient.ensureQueryData(folderQuery(id))`). The page then reads the same queries from the cache, so nothing
  waterfalls and nothing flickers.
- **Rarely used parts are lazy.** Administration, the link pages and the gallery are separate chunks, so a family
  member's phone downloads only what it uses.

### Where state lives

Each piece of state has exactly one home, chosen by who needs it and how long it must last:

| State | Home | Why |
|---|---|---|
| What the page shows: folder, sort, view, filters, search, tab | the URL (router) | survives reload and back; shareable |
| Data from the server | TanStack Query cache, through the feature's queries | one copy, refreshed and invalidated in one place |
| Device preferences: accent, language, tiles, recents | a Zustand store persisted on the device | read everywhere, kept across sessions |
| Long-lived processes: the session, later the upload engine | `@paco-drive/core`, observed with Zustand or `useSyncExternalStore` | must outlive pages and work in the native app |
| What one component needs: an open menu, a field being typed, the selection in one list | `useState` in that component | nobody else needs it |

Server data is never copied into a store or into `useState`: copying it is how a list ends up stale.

### Features

```
web/src/
  app/          App.tsx, router.tsx (the whole route tree), config.ts, the api instance
  frame/        DriveFrame, AccountMenu: the signed-in chrome
  features/
    auth/       pages/, queries.ts
    drive/      pages/, components/, dialogs/, queries.ts, search.ts, types.ts
    account/    pages/, components/, queries.ts
    admin/      pages/, components/, dialogs/, queries.ts
    status/     pages/: unreachable, update required, not found, error
  shared/       i18n/, errors/, forms/, preferences/, hooks/
  dev/          the component gallery, development only
  main.tsx
```

- **A feature folder holds what changes together:** a screen, its dialogs, its components and the queries they use.
  Removing a feature means removing its folder and its routes.
- **Features do not import each other.** The reason here is the bundle: admin's code must not leak into the drive
  chunk, and a lazy route must stay lazy. What two features need goes to `shared/`, or to `@paco/ui` when it is
  generic UI. `shared/` imports no feature, for the same reason.
- **`queries.ts` is the only door to the server.**
  - It exports query option factories (`folderQuery(id)`, `usersQuery()`), which route loaders and components both
    use.
  - It exports mutation hooks (`useCreateFolder`), each invalidating exactly the queries it changes.
  - Query keys live there and nowhere else.
- **Data is asked for at the top and passed down.** Pages and a few connected components call queries. Feature
  components receive data and callbacks as props, so they appear in the gallery with plain values and two pages can
  reuse them.
- **Pages assemble.** A page reads its route, its queries and its preferences, then composes patterns and feature
  components. It contains no fetching logic and almost no CSS.
- **One component for every screen size.** Breakpoints are CSS. `useBreakpoint` is used only where the structure
  really differs, such as the account menu opening inside the page on phones.
- **Forms use React Hook Form** with our fields. Each form is a component in its feature, validated by core rules;
  `shared/forms` maps the server's `errors[].field` onto its fields.
- **User-facing text** lives in one file per language (`shared/i18n/messages/<lang>.json`), keyed by feature
  (`drive.newFolder.title`), so a third language is one new file. Components get text through `useIntl` or
  `<FormattedMessage>`, never from string literals.

## Types, values and support code

Every type, value and helper has a named home. There is no `utils/`, `helpers/` or `common/` folder: a helper with no
better name than "util" has not found its owner yet.

### API types: one copy, the contract's shape

- **`core/<domain>/types.ts`** holds the hand-written contract types of that domain, exactly as they travel: response
  objects (`Account`, `FolderNode`), request bodies (`CreateFolderBody`, `UpdateUserBody`) and query parameters
  (`ListChildrenParams`). Field names are the contract's.
- **No separate model or view-model classes.** Server data lives in the TanStack Query cache as plain objects, which
  is what lets the cache compare, share and refresh them. Wrapping them in classes or copying them into parallel
  "models" would break that and duplicate every type.
- **Discriminated unions** for the contract's alternatives: `Node = FolderNode | FileNode` (by `type`),
  `Archive = ArchivePending | ArchiveReady | ArchiveFailed` (by `status`). Code narrows on the tag.
- **Shared wire shapes** live in `core/api/`: `envelope.ts` (success and error envelopes, `FieldError`), `page.ts`
  (`Page<T>` with `items` and `nextCursor`), `codes.ts` (every `reason` and success code from `x-paco-codes`).

### Enumerations: string enums

```ts
// core/nodes/values.ts
export enum NodeTypeEnum {
  Folder = "folder",
  File = "file",
}

export enum SortFieldEnum {
  Name = "name",
  Size = "size",
  ModifiedAt = "modifiedAt",
  Type = "type",
}
```

- **String enums only, valued exactly as in the contract** (`Folder = "folder"`), so the JSON from the server
  matches with no conversion and discriminated unions still narrow (`type: NodeTypeEnum.Folder`).
- **Named with the `Enum` suffix,** as in the backend; members in PascalCase.
- **No `const enum` and no numeric enums:** Vite compiles one file at a time, which breaks `const enum`, and numbers
  would not match the contract's strings.
- Each domain's enums live in **`core/<domain>/values.ts`** (`RoleEnum`, `NodeTypeEnum`, `SortFieldEnum`,
  `LinkStatusEnum`). `Object.values(SortFieldEnum)` checks a value at runtime, for example a search param.
- Enums the UI alone defines (`FolderTilesEnum`, `DensityEnum`) live with their owner, here `shared/preferences/`.

### Derived facts: pure functions next to the types

- **`core/<domain>/selectors.ts`** answers questions about API objects: `canWrite(account)`, `canRead(account)`,
  `isAdmin(account)`, `remainingBytes(account)`, `isRootFolder(node)`. The app never repeats these checks inline;
  the native app calls the same functions.
- **Rules** (`core/<domain>/<rule>.ts`: `names.ts`, `password.ts`, `quota.ts`) validate input and return a rule name
  or `null`. Their limits are named constants in the same file (`PASSWORD_MIN_LENGTH = 12`,
  `NODE_NAME_MAX_LENGTH = 255`), because the rule owns them.
- **Formatting** that has no React in it is in `core/format/` (`formatBytes`, `serverNow`). Formatting that needs the
  active language object lives in `web/shared/i18n/` (`useFormatBytes` wrapping `formatBytes` with the locale).

### Configuration and constants

- **`web/src/app/config.ts`**: the app's own settings (`API_BASE_URL = "/api/v1"`, `SUPPORTED_API_MAJOR = 1`,
  `SERVER_RETRY_MS = 30_000`).
- **A constant used by one module** stays in that module, named (`RECENT_FOLDERS_MAX = 5` in `recentFolders.ts`).
- **Design values** are tokens, in CSS. The few the JavaScript also needs live in
  `ui/src/foundations/breakpoints.ts`. `foundations/media.css` declares the same numbers as `@custom-media` rules for
  CSS. These are the only values written twice, because CSS cannot import JavaScript; each file says where the other
  one is.

### Route state

- **`features/<feature>/search.ts`** declares the typed search params of that feature's routes and their defaults
  (`folderSearch`: `sort`, `order`; later `view`, filters). They are validated against the `values.ts` enums, so a
  hand-edited URL with a bad value falls back to the default instead of breaking the page.

### Messages

- **`shared/i18n/messages/en.json` is the reference.** `shared/i18n/messageKeys.ts` derives
  `MessageKey = keyof typeof en`, so a missing or misspelt key fails the type check. `it.json` must have the same
  keys; the check fails otherwise.
- **`shared/errors/reasons.ts`** maps each `reason` and validation `rule` to a `MessageKey`. It is the only place
  where an API code turns into words.

### Hooks and other support

- **Generic React hooks** (not tied to a feature, not UI) live in `web/src/shared/hooks/` (`useDocumentTitle`,
  `useServerTime`). UI hooks such as `useBreakpoint` are in `@paco/ui`.
- **Feature-only types** that are neither API types nor props go in `features/<feature>/types.ts`.
- **Static files** (favicon, web manifest) go in `web/public/`. Fonts come from `@fontsource` through `@paco/ui`, never
  from a CDN.
- **`web/src/vite-env.d.ts`** types `import.meta.env` and CSS Modules.

## Naming

| Thing | Rule | Example |
|---|---|---|
| Component, its file and folder | PascalCase noun | `FolderTiles.tsx` in `components/folder-tiles/` |
| Folder | kebab-case | `folder-tiles/`, `settings-row/` |
| Hook | `use` + what it gives | `useFolder`, `useBreakpoint` |
| Mutation hook | `use` + verb + noun | `useCreateFolder`, `useResetUserPassword` |
| Page | noun + `Page` | `FolderPage`, `UsersPage` |
| Dialog | noun or verb + `Dialog` | `MoveDialog`, `RenameDialog` |
| Props | component + `Props` | `ButtonProps` |
| CSS class | camelCase, meaning not look | `.title`, `.selected`, never `.bold`, `.green` |
| Message key | `feature.screen.element` | `admin.users.newUser` |
| Core endpoint | the contract's `operationId` | `listChildren`, `resetUserPassword` |
| API type | the contract's schema name | `Account`, `FolderNode`, `CreateFolderBody` |
| Enum | singular noun + `Enum`, PascalCase members | `NodeTypeEnum.Folder` |
| Constant | UPPER_SNAKE_CASE, with its unit | `SERVER_RETRY_MS`, `PASSWORD_MIN_LENGTH` |
| Selector | a question or a fact | `canWrite`, `isRootFolder`, `remainingBytes` |
| Query factory | noun + `Query` | `folderQuery(id)`, `usersQuery()` |

## Code style

- **Read top to bottom:** guard clauses first, the main path unindented, early returns over nested conditions.
- **No clever one-liners.** Intermediate results get a named variable. `switch` over chains of `if` on one value.
- **No magic values:** numbers and strings with meaning are named constants next to their owner.
- **One decision, one place.** A rule, a mapping or a branch exists once and is called; it is never copied.
- **Small files:** a file past about 150 lines usually holds two components; split it.
- **Comments say why, briefly.** No banners, no restating the code.
- **Types are exact:** discriminated unions narrowed on their tag; no `any`, no non-null `!` without a comment why.
