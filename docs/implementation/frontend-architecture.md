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

## `@paco/ui`: layers

```
ui/src/
  foundations/   the style foundation: theme.css.ts (tokens), type.css.ts, interaction.ts, breakpoints.ts,
                 accents, base.css.ts
  primitives/    what everything draws with, using only the foundations: Icon, Spinner, Heading, Text
  components/    single-purpose controls: Button, TextField, Checkbox…
    internal/    private building blocks of the components, never exported: the tooltip, the field frame…
  patterns/      compositions of components: Dialog, Menu, Toast, Notification, PageHeader, SettingsRow, LinkTile,
                 Table, SaveBar, EmptyState, StatusPage, AppFrame, AppHeader, SideNav
  layout/        Stack, Inline, Grid: added with the first page that needs them, not before
  index.ts       the only public entry
```

Dependencies only point downwards: `patterns` → `components` → `layout` → `primitives` → `foundations`. Inside
`components`, a control may use another one or a private block, and a private block may use a control, as long as no
file ends up importing itself: the structure script fails on any import cycle. A component never imports a pattern,
and a pattern never redefines what a component already does. If a pattern needs a button, it uses `Button`.

**Public or private is a separate question,** answered by `index.ts` alone: a block is private because it is not
exported. Where a block sits says what it may use; whether it is exported says who may use it.

**Nothing is built before something uses it.** No helper, layout component or gallery page exists until a real
component or page needs it. The gallery returns with the first component, organised like any other page.

## The style foundation

Styles are written in TypeScript (`*.css.ts`) with vanilla-extract and compiled to static CSS at build time; nothing
runs in the browser. Every value comes from the foundation below; a component's own `.css.ts` only arranges them.

### Tokens: `vars`

One typed object from `foundations/theme.css.ts`, in groups:

| Group | Holds | Example |
|---|---|---|
| `color` | surfaces, text, icons, borders, the fixed status colours, and `color.accent` (the personal colour) | `vars.color.text.secondary` |
| `color.state` | the shared interaction colours: hover (#e8e8e8), pressed (gray 20), disabled fill, disabled text, focus | `vars.color.state.hover` |
| `space` | the spacing scale, 2 to 96px | `vars.space["05"]` |
| `size` | control heights (32, 40, 48) and icon sizes (16, 20, 32, 48) | `vars.size.md`, `vars.size.icon.sm` |
| `radius`, `border` | the few round shapes; line and focus widths | `vars.border.focusWidth` |
| `motion` | durations (110, 240, 690ms) and the one curve; all zero with reduced motion | `vars.motion.fast` |
| `shadow` | the one shadow, for dialogs, toasts and the drag label | `vars.shadow.float` |

A misspelt token does not compile. The CSS variables keep readable names (`--color-state-hover`), so the browser's
inspector stays readable. The personal accent redefines only `vars.color.accent` under `:root[data-accent="…"]`.

### Typography: tokens inside the library, components for pages

- **Type tokens** live in `foundations/type.css.ts`: one style piece per level of `DESIGN.md`, holding size, weight,
  line height, family and letter spacing together, so they are never paired by hand. Inside the library a component
  uses one with a single line in its styles (`...type.bodyCompact01`).
- **Pages never style text.** They use two library components:
  - `Heading`: `level` (H1–H6, the structure screen readers follow; required) and `size` (Display, PageTitle,
    LargeTitle, Section, Subsection; derived from the level by default, overridable).
  - `Text`: `size` (Body, BodyCompact, BodyLarge, Label, Number in Plex Mono), `colour` (Primary, Secondary, Helper,
    Error, Disabled), `as` (paragraph, span) and `truncate`; defaults Body, Primary, paragraph.

### Interaction: written once

`foundations/interaction.ts` owns everything that every interactive component shares: the selectors (hover, pressed,
focus-visible, disabled, pending), the focus ring (2px inset, with the danger and warning variants), the pressed and
hover colours and the not-allowed cursor. Components import them; none writes its own focus ring or hover rule.

### Breakpoints

`foundations/breakpoints.ts` holds the numbers (672, 1056, 1312, 1584) and the media queries built from them
(`media.md`, `media.belowMd`…): one file, so the values exist once for JavaScript and styles alike.

### Variants and states

- **Styles read as styles.** A component imports its own `.css.ts` as `import * as styles from "./Button.css"`, and
  the file names its exports after the parts they style: `root` for the outer element, then `label`, `icon`… So
  `className={styles.root(…)}` is plainly a style, never mistaken for any other function.
- **Variants are recipes keyed by enums.** A component declares them once in a `recipe` with the enum values as keys
  and calls it: `styles.root({ kind, size })`. Class names are never concatenated by hand.
- **States are React Aria's `data-*` attributes** in `selectors`, through the shared selectors of `interaction.ts`.
- **No raw values and no inline `style`,** except a value computed at runtime, such as a progress width.

## The component recipe

Every component and pattern lives in its own folder, named after it, with up to four files:

```
components/button/
  Button.tsx          the component, nothing else
  Button.props.ts     ButtonProps and every type its props need (types only: they vanish at runtime)
  Button.enums.ts     ButtonKindEnum, ButtonSizeEnum: runtime values used by props, styles and callers
  Button.css.ts       its styles: a recipe for variants, plain styles otherwise
```

Each file exists only when the component has props, enums or styles of its own. There is **no `index.ts` per folder**:
other files import the component file directly, and `ui/src/index.ts` is the only public entry, its exports grouped by
component with a blank line between groups. Enums are never declared anywhere else than an `.enums.ts` file: the
styles import them without depending on the props, and the props import them as types. The only other file a component
may have is data it draws: `Icon.paths.ts`.

**Private building blocks** (`ui/src/components/internal/`) follow the same recipe. Such a block owns the root element
and every class it styles, and receives the rest as children, so no class crosses from one folder to another. It is
never exported from `index.ts`.

- **One component per file, named exports only,** never `export default`.
- **Props live in their own file,** with every type that composes them, so the component file holds only the
  component. React Aria props are picked by name (`Pick<AriaButtonProps, "onPress" | "isDisabled" | …>`), never
  copied and never inherited wholesale: every prop a component offers is written in its props file, and a new one is
  added by name when needed.
- **Variant props are enums** (`kind={ButtonKindEnum.Primary}`), declared in the enums file and used as the
  recipe's keys. No boolean piles (`primary`, `small`, `danger`); a single on/off switch such as `truncate` stays a
  boolean.
- **Behaviour comes from React Aria Components.** We write markup and styles; focus, keyboard, Esc, outside press and
  screen-reader semantics are React Aria's. A component never reimplements them.
- **Text comes through props, as strings.** The library has no messages. Labels, titles and errors are passed in
  already translated, with `useIntl().formatMessage`, never as `<FormattedMessage>` elements.
- **Placeholders never carry needed information:** their colour is the low-contrast placeholder token of `DESIGN.md`,
  so anything a person needs goes in the label or the helper text.
- **No component is defined inside another component's file,** pages included: each has its own folder and is
  imported.

### Patterns are compound components

A pattern with several regions exposes them as parts, so the caller composes it instead of passing a dozen props:

```tsx
<Dialog>
  <Dialog.Header
    context="In Holidays 2026"
    title="New folder"
  />

  <Dialog.Body>
    <TextField label="Folder name" />
  </Dialog.Body>

  <Dialog.Actions>
    <Button
      kind={ButtonKindEnum.Secondary}
      slot="close"
    >
      Cancel
    </Button>
    <Button
      kind={ButtonKindEnum.Primary}
      type="submit"
    >
      Create
    </Button>
  </Dialog.Actions>
</Dialog>
```

The same goes for `PageHeader` (`.Crumbs`, `.Title`, `.Meta`, `.Actions`), `SettingsRow` (`.Text`, `.Controls`),
`AppFrame` (`.Header`, `.Side`, `.Content`) and `Table`. Parts live in the pattern's folder, one file each, and are
attached to the pattern in the pattern's own file.

### Pages compose, they do not style

Text in pages comes from `Heading` and `Text`, spacing from the layout components once the first page brings them,
everything else from patterns. A page or feature component has a `.css.ts` only for what is truly its own.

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
    drive/
      pages/
        folder/             FolderPage.tsx, FolderPage.css.ts, its enums and props: one folder per page
      components/
        folder/             the components of the folder page only
          folder-tiles/
          sort-control/
        shared/             components used by several pages of this feature
      dialogs/
      queries.ts, search.ts, types.ts
    auth/, account/, admin/, status/   the same shape
  shared/       i18n/, errors/, forms/, preferences/, hooks/, components/ (used by several features)
  dev/          pages/gallery/ and components/gallery/: the component gallery, development only
  main.tsx
```

- **One folder per page,** even when a feature has a single page: a page grows its own styles, enums and props.
  The page file is `<Name>Page.tsx` inside `pages/<name>/`.
- **Components are grouped by the page that uses them** (`components/<page>/<component>/`), so opening a page
  tells you where its pieces are. A component used by several pages of the feature goes to `components/shared/`;
  one used by several features goes to `web/src/shared/components/`; one that knows nothing about Drive goes to
  `@paco/ui`.
- **Folder names say what the thing is,** not where it sits: `folder-tiles/`, not `folder-tiles-section/`.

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
- **Pages assemble, and hold only the page.** Pages live in `pages/`. A page reads its route, its queries and its
  preferences, then composes patterns and feature components imported from `components/`. It defines no component
  of its own, contains no fetching logic and almost no styles.
- **One component for every screen size.** Breakpoints are CSS. `useBreakpoint` is used only where the structure
  really differs, such as the account menu opening inside the page on phones.
- **Forms use React Hook Form** with our fields. Each form is a component in its feature, validated by core rules;
  `shared/forms` maps the server's `errors[].field` onto its fields.
- **User-facing text** lives in one file per language (`shared/i18n/messages/<lang>.json`), keyed by feature
  (`drive.newFolder.title`), so a third language is one new file. Components get text through `useIntl`, never from
  string literals.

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
- **Named with the `Enum` suffix,** as in the backend; members in PascalCase. The value follows where it ends up:
  the contract's exact string for API enums, the real tag for element enums (`"h1"`, `"p"`), lowercase kebab-case
  for the library's variants (`"page-title"`), since those surface in class names and the inspector. Spacing steps
  are the exception: `SpaceEnum.Step05 = "05"` is its key in `vars.space`, so `vars.space[step]` needs no conversion.
- **Enums replace `as const` arrays, where they make sense.** When one only gets in the way, such as a public prop whose
  values belong to a private block, a string literal union is the plain choice: `marking?: "none" | "required" |
  "optional"`.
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
- **Design values** are tokens in `vars`. Breakpoints are numbers in `ui/src/foundations/breakpoints.ts`, read by
  JavaScript and by styles (through `media`), so they exist once.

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
- **`web/src/vite-env.d.ts`** types `import.meta.env`.

## Automatic checks

`npm run check` runs Biome's linter, `scripts/check-structure.mjs` and the type check. The structure script fails on:

- a component folder without `Name.tsx`, or with a file that does not belong to it;
- a page outside its own folder, or not named `<Name>Page.tsx`;
- more than one component in a file, or a `function` declaration;
- an enum outside an `.enums.ts` file, or an enum not named `…Enum`;
- a folder name that is not kebab-case;
- a `.css.ts` file imported by a component other than as `* as styles`;
- a raw colour (`#…`, `rgb()`, `hsl()`), size (`px`, `rem`, `em`) or duration (`ms`) in a `.css.ts` file other
  than the tokens, or an inline `style` in a `.tsx` file;
- an import that breaks the layers: `foundations` importing anything above it, `primitives` importing `layout`,
  `components` or `patterns`, `components` importing `patterns`, any import cycle, a feature importing another
  feature, `shared/` importing a feature, `ui` importing a Paco Drive package, `core` importing React or the DOM.

Every rule a machine can check belongs there, so reviews spend their time on what only a person sees.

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
- **Constants first, then code.** All constants of a block are declared together at its top (a blank line only
  between different logical groups), then a blank line, then the logic. Constants and logic are never interleaved.
- **One decision, one place.** A rule, a mapping or a branch exists once and is called; it is never copied.
- **Small files:** a file past about 150 lines usually holds two components; split it.
- **Comments say why, briefly.** No banners, no restating the code.
- **Types are exact:** discriminated unions narrowed on their tag; no `any`, no non-null `!` without a comment why.
- **Arrow functions everywhere:** components, helpers and handlers are `const name = (…) => …`. No `function`
  declarations.

### JSX layout

There is no formatter: no tool can produce this layout, so it is written by hand. Biome only lints.

- **One prop per line** when an element has more than one. An element with a single prop stays on one line.
- **Children on their own lines,** text included: `<Label className={styles.label}>`, then `{label}`, then `</Label>`.
- **A blank line between sibling blocks** of a component: a label, a row, a message.
- **Conditionals without parentheses,** the element on the line below:

  ```tsx
  {isInvalid &&
    <FieldError className={styles.error}>
      {error}
    </FieldError>
  }
  ```

- **Lists the same way:** `{items.map((item) =>`, the element on the next line, then `)}`.
