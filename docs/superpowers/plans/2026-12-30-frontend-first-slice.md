# Frontend first slice Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan step by step. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the component library `@paco/ui`, the platform-free `@paco-drive/core` and the Drive web app, covering
everything the backend serves today: sign in, the session, browsing folders, creating, renaming and moving folders,
the account pages and administration.

**Architecture:** One npm workspace in `/frontend` (`ui`, `core`, `web`), already scaffolded and committed. `@paco/ui`
is the generic library of the owner's product suite, built on React Aria Components and vanilla-extract; it knows
nothing about files. `@paco-drive/core` holds the API types, client, session, rules and formatting, with no React and
no DOM. `@paco-drive/web` is the Vite SPA that uses both.

**Tech Stack:** Node 26 / npm 11 workspaces, TypeScript (strict), React 19, Vite 8, React Aria Components,
vanilla-extract (css and recipes), TanStack Router (code-based routes), TanStack Query, Zustand, React Hook Form,
react-intl, `@fontsource` IBM Plex, Biome (linter only). Each dependency is pinned to the exact version installed in
the step that adds it.

**Spec (binding):** `DESIGN.md` (every component's look, states, options and defaults; it wins over our own choices),
`docs/implementation/frontend-architecture.md` (layers, style foundation, component recipe, naming, code style, JSX
layout), `docs/implementation/frontend-review-checklist.md`. Also: the design-system document (private artifact),
`PRODUCT.md`, `docs/implementation/frontend.md`, the contract `docs/api/paco-drive.v1.openapi.yaml`.

Paths below are relative to `frontend/`.

## How every step runs

1. Implement the step: **at most 10 files** created or changed, nothing outside the step.
2. `npm run check` (Biome, structure script, type check) and `npm run build` are clean; the gallery or the app is
   looked at in the browser at 1440, 834 and 390px.
3. A reviewer agent reviews the step against the checklist.
4. The owner gets the reviewer's findings as one table (what, impact, rule broken, severity, proposed fix) and
   decides; nothing is fixed before.
5. The approved fixes are made.
6. The owner reviews.
7. Commit (only this step's files) and push. The next step starts only after that.

If the design does not cover something the step needs, the step stops: the gap is decided with the owner, written
into the design document and `DESIGN.md`, and only then coded.

## Global Constraints

- **Build only what the backend serves** (`docs/roadmap.md`): no uploads, files, downloads, trash, links, search or
  preview in this slice; their entries and buttons are not shown at all, never as placeholders or with mock data.
- **No code generators;** TanStack Router uses code-based routes.
- **No tests** until the owner asks; verification is the checks, the build and the browser.
- **Library rules:** `@paco/ui` never imports `@paco-drive/*` and holds no messages; every component offers its
  options with a library default, and Paco Drive picks its own settings (`DESIGN.md` tables).
- **Core rules:** no React, DOM, `window` or storage; `fetch` and `Intl` are allowed.
- **Code style:** arrow functions only; one JSX prop per line when more than one, children on their own lines, blank
  lines between sibling blocks, `{cond &&` with the element on the next line; constants first, then logic; in the apps,
  enums for every variant, in `.enums.ts` (the library uses string unions); props in `.props.ts`; no `index.ts` per folder; pages hold only the page.
- **Everything in English;** user-facing text only through react-intl.
- **Never stop a process you did not start;** ask the owner when a port is busy.

## Review Focus

- **A reload while signed in** must land on the same page: `POST /auth/refresh` runs before the first route renders.
- **Two requests getting `ACCESS_TOKEN_EXPIRED` at once** trigger one refresh, not two.
- **A folder deleted or moved while open,** or a stale URL: "not found", never a crash or stale ancestors.
- **A taken or Windows-invalid name** when creating or renaming: the final name, or the broken rule on the field.
- **Permissions changed or the account disabled mid-session:** the app reacts as `frontend.md` says.
- **The personal accent and reduced motion** apply everywhere at runtime, through the tokens only.

---

## Part 1: `@paco/ui`

Steps 1 to 14 were built before the public API conventions of 2026-12-31 and brought to them by
`2026-12-31-ui-public-api-conventions.md`; their rows below keep the names of their time. Every step from 15 on
follows the conventions in `docs/implementation/frontend-architecture.md` from the start: string unions, no enums,
`FieldProps` for a field, options that return the caller's objects, `ref` and `data-*` on every component.

Every component step also adds its section to the gallery, so the owner can try it.

| Step | Files (≤10) | What it delivers | Verified by |
|---|---|---|---|
| 0 | `biome.json`, `package.json`, `tsconfig.base.json`, `scripts/check-structure.mjs`; this plan | The tooling: Biome as linter only (the owner's JSX layout is hand-written), `npm run check` with the structure script, and every automatic check of `frontend-architecture.md`; `exactOptionalPropertyTypes` is off because React Aria declares optional props without `\| undefined`, so wrappers forwarding them would not compile, and React treats a missing prop and an undefined one alike | each rule fails on a throwaway file that breaks it |
| 1a | `ui/src/foundations/theme.css.ts`, `accent.enums.ts`, `accents.ts`; `ui/package.json`, `web/package.json`, `web/vite.config.ts` | The tokens of `frontend-architecture.md`: `vars` in its groups with every `DESIGN.md` value, the six accents, reduced motion; vanilla-extract and the fonts installed | check and build; the compiled CSS holds every token and accent block |
| 1b | `ui/src/foundations/type.css.ts`, `interaction.ts`, `breakpoints.ts`, `base.css.ts`; `ui/src/index.ts` | The type tokens, the shared interaction selectors and focus rings, breakpoints with their media queries, the base styles and the public entry with the fonts | check and build |
| 2a | `ui/src/components/heading/` (tsx, props, enums, css); `ui/src/index.ts`; `ui/package.json` (`@vanilla-extract/recipes`) | `Heading`: level, size from the level by default | check and build |
| 2b | `ui/src/components/text/` (tsx, props, enums, css); `ui/src/index.ts` | `Text`: size, colour, element, truncate | check and build |
| 3a | `ui/src/foundations/space.enums.ts`, `ui/src/layout/stack/` (tsx, props, css); `ui/src/index.ts` | `SpaceEnum` and `Stack`, whose gap is required | check and build |
| 3b | `web/src/dev/pages/gallery/` (tsx, css), `web/src/dev/components/gallery/` `colours/` (tsx, css), `accents/` (tsx, css), `type/` (tsx), `spacing/` (tsx, css); `web/src/main.tsx` | The gallery comes back with the tokens: every colour, the six accents, the type scale through Heading and Text, the spacing scale | the owner sees the tokens in the browser |
| 4a | `ui/src/components/icon/` (tsx, props, enums, css, paths), `ui/src/foundations/theme.css.ts` (icon sizes), gallery section; `ui/src/index.ts` | `Icon` with `IconNameEnum`, `IconSizeEnum` (16, 20, 32, 48; Sm by default) and the design's icon set, eye included | gallery |
| 4b | `ui/src/components/spinner/` (tsx, css), gallery section; `ui/src/index.ts` | `Spinner`: the small icon size, no options, since DESIGN.md uses it only in place of an icon | gallery |
| 5a | `ui/src/components/button/` (tsx, props, enums, css), gallery section; `ui/src/index.ts`; `ui/package.json` (React Aria Components) | `Button` with a label: six kinds, three sizes (48px on phones), every state of `DESIGN.md`, an optional icon on the right, pending with the spinner, own focus colours for danger and warning, labels that wrap | gallery, keyboard and mouse |
| 5b | `ui/src/internal/tooltip/` (tsx, props, css), `ui/src/components/button/` (tsx, props, css), gallery section | The icon-only button, square, with its name as a tooltip | gallery |
| 6 | `ui/src/internal/field-frame/` (tsx, props, css), `ui/src/components/text-field/` (tsx, props, enums), gallery section; `ui/src/index.ts` | The shared field frame (it owns its root and classes) and `TextField`: types, required/optional indicator per product, password eye on by default, error in place of help, aria validation | gallery |
| 7a | `ui/src/components/internal/field-frame/` (tsx, props, css), `ui/src/components/internal/field-button/` (tsx, props, css), `ui/src/components/text-field/` (tsx; css removed) | The frame draws the input itself and a private `FieldButton` draws the icon buttons at the end of a box, so the number field copies neither | gallery: text fields unchanged |
| 7b | `ui/src/components/number-field/` (tsx, props), the frame's unit, gallery section; `ui/src/index.ts`; `DESIGN.md` | `NumberField`: integers or decimals in the interface language, min, max, step, format options, optional unit and −/+ buttons, no mouse wheel | gallery |
| 8a | `ui/src/components/internal/field-label/` (tsx, props, css), `ui/src/components/internal/field-messages/` (tsx, props, css), the frame; the fields' props | The label with its marking and the help-or-errors line become private blocks, so a checkbox group shares them with the fields | gallery: fields unchanged |
| 8b | `ui/src/components/checkbox/` (tsx, props, css), `ui/src/components/checkbox-group/` (tsx, props, css), gallery section; `ui/src/index.ts`; `DESIGN.md` | `Checkbox` (on, off, mixed, whole row) and `CheckboxGroup` (label, marking, errors under the group) | gallery |
| 8c | `ui/src/components/switch/` (tsx, props, css), gallery section; `ui/src/index.ts`; `DESIGN.md` | `Switch`: applies at once, label right or left, help, optional on/off text | gallery |
| 9a | `ui/src/components/segmented-control/` (tsx, props, css), `ui/src/components/internal/segment/` (tsx, props, css), `ui/src/components/internal/tooltip/` (rewritten on React Aria's trigger hooks), gallery section; `ui/src/index.ts`; `DESIGN.md` | `SegmentedControl` (ink fill, arrow keys, text or icon segments with tooltips); the tooltip now works on any control, on hover and on keyboard focus | gallery, keyboard and mouse |
| 9b | `ui/src/components/swatch-picker/` (tsx, props, css), gallery section; `ui/src/index.ts`; `DESIGN.md` | `SwatchPicker`: a radio group of colour tiles, the options passed by the caller | gallery |
| 10a | the frame (`control` slot, end block), `ui/src/components/internal/list-box/` (tsx, props, css), `ui/src/foundations/type.css.ts` (`weight`) | The frame takes a field's own control; the private list a select and a multiselect open | gallery: fields unchanged |
| 10b | `ui/src/components/select/` (tsx, props, css), gallery section; `ui/src/index.ts`; `DESIGN.md` | `Select` from tablets up: the flat list under the field, as wide as it, at most eight items | gallery, keyboard and mouse |
| 11a | `ui/src/foundations/colour.enums.ts`, `colour.css.ts`, `ui/src/primitives/tag/` (tsx, props, css), gallery section; `ui/src/index.ts`; `DESIGN.md` | `ColourEnum`, the shared colours, `Tag` | gallery |
| 11b | `ui/src/components/chip/` (tsx, props, css), gallery section; `ui/src/index.ts`; `DESIGN.md` | `Chip`, the selectable kind | gallery, keyboard and mouse |
| 11c | `ui/src/components/chip-group/` (tsx, props, css), gallery section; `ui/src/index.ts`; `DESIGN.md` | `ChipGroup`, the removable kind | gallery, keyboard and mouse |
| 12a | `ui/src/foundations/checkbox.css.ts`, `ui/src/components/checkbox/Checkbox.css.ts`, the list's multiple mode | The checkbox's box and marks as shared styles, so the multiselect list draws the same checkbox | gallery: checkboxes unchanged |
| 12b | `ui/src/components/internal/select-frame/` (tsx, props, css), `ui/src/components/internal/selection-tags/` (tsx, props, css), `ui/src/components/multiselect/` (tsx, props), `Select.tsx`, gallery section; `ui/src/index.ts`; `DESIGN.md` | A private SelectFrame shared by Select and `Multiselect`: the list stays open while ticking, the box shows tags with "+N" or a count | gallery, keyboard and mouse |
| 13 | `ui/src/patterns/dialog/` (Dialog, DialogHeader, DialogBody, DialogActions, each with props and css; enums), the `overlay` and `size.dialog` tokens, gallery section; `ui/src/index.ts`, `DESIGN.md` | `Dialog` S/M/L (M default) composed of `Dialog.Header` (context, title, ×), `Dialog.Body` and `Dialog.Actions`, a form around body and actions; scrolling content, opening motion, full width on phones | gallery, keyboard and mouse |
| 14 | `ui/src/foundations/list-item.css.ts` (the item states shared with the select list), `ui/src/patterns/menu/` (Menu, MenuItem, MenuSeparator, each with props and css), gallery section; `ui/src/index.ts`, `DESIGN.md` | `Menu` opened by the caller's button: flat bordered, 160–288px, items with icon and shortcut, danger and disabled items, separators | gallery, keyboard and mouse |
| 15 | `ui/src/patterns/toast/` (ToastRegion, toastQueue, props, css), `ui/src/patterns/notification/` (tsx, props, css), gallery section; `ui/src/index.ts` | Toasts (stack of three, "+N more", stay/leave and duration props) and inline notifications | gallery |
| 16 | `ui/src/layout/grid/` (tsx, props, css), gallery; `ui/src/index.ts`; `DESIGN.md` | The grid, the layout the page patterns need besides the Stack (rows and columns came with the conventions plan, step 4) | gallery at three widths |
| 17 | `ui/src/patterns/app-frame/`, `app-header/`, `side-nav/`, gallery | The frame: dark header, transfer-line slot, side column with its states | gallery at three widths |
| 18 | `ui/src/patterns/page-header/`, `link-tile/`, gallery | Page header (crumbs or back link, title, meta, actions) and the folder tile with every state | gallery |
| 19 | `ui/src/patterns/settings-row/`, `save-bar/`, `empty-state/`, `status-page/`, gallery | Settings rows, the save bar with its four states, empty and status pages | gallery |
| 19b | every component with text that may not fit, `ui/src/primitives/text/`, `DESIGN.md`, the architecture doc | Wrap or cut: each such component takes `isTruncated`, one line with an ellipsis and the whole text in the library's tooltip, or else it wraps; each keeps today's look as its default; Text moves to the library's tooltip | gallery and dev pages at three widths |
| 20 | `ui/src/patterns/table/` (Table, parts, props, css), gallery | `Table`: sortable headers, row states, two-line rows on phones | gallery |

## Part 2: `@paco-drive/core`

| Step | Files (≤10) | What it delivers |
|---|---|---|
| 21 | `core/src/api/` (envelope, page, codes, PacoApiError, NetworkError, client) | The one client: envelope, typed errors, network errors, the refresh hook |
| 22 | `core/src/server/` (types, endpoints), `core/src/auth/` (types, endpoints, session), `core/src/format/` (bytes, dates) | Server info, login, refresh and logout, the single-flight session, byte and server-time formatting |
| 23 | `core/src/account/` (types, values, selectors, endpoints, password), `core/src/nodes/` (types, values, selectors, endpoints, names) | Account and node types, enums, selectors, endpoints and rules |
| 24 | `core/src/admin/` (types, endpoints, quota), `core/src/index.ts` | Admin users and settings; the public entry |

## Part 3: `@paco-drive/web`

| Step | Files (≤10) | What it delivers |
|---|---|---|
| 25 | `web/src/app/` (App, router, config, api), `web/src/shared/i18n/` (locale, messageKeys, en.json, it.json) | Providers, the route tree of the architecture doc, language from storage or browser |
| 26 | `web/src/shared/errors/` (reasons, useErrorMessage), `web/src/shared/preferences/` (preferences, enums), `web/src/shared/forms/applyServerErrors.ts` | Error messages, device preferences (accent, language, tiles, recents, space used), server errors on fields |
| 27 | `web/src/features/auth/` (pages/sign-in, queries, useSession), `web/src/features/status/pages/` (four status pages) | Sign in, session restore, unreachable, update required, not found, error |
| 28 | `web/src/frame/` (DriveFrame, SideColumn, AccountMenu) | The signed-in frame and the account menu |
| 29 | `web/src/features/drive/` (queries, search, recentFolders, pages/folder, components/folder/folder-tiles, sort-control) | Browsing folders |
| 30 | `web/src/features/drive/dialogs/` (NewFolderDialog, RenameDialog), `components/folder/folder-menu` | New folder and rename |
| 31 | `web/src/features/drive/dialogs/move-dialog/` (MoveDialog, FolderPicker, props, css) | Move |
| 32 | `web/src/features/account/` (pages/my-account, pages/appearance, components, queries) | My account and Appearance |
| 33 | `web/src/features/admin/` (pages/users, components/users/users-toolbar, queries) | The accounts list |
| 34 | `web/src/features/admin/` (pages/new-user, pages/user, dialogs/ResetPasswordDialog, pages/settings) | New account, one account, password reset, server settings; record what is live, in `docs/roadmap.md` or a frontend file |

Steps 17 to 20 and 28 to 34 name folders rather than every file: each is split again if it goes past 10 files.
