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
| `@paco-drive/web` | `frontend/web` | The Drive web app | `@paco/ui`, `@paco-drive/core`, router, query, forms, intl; it hands its router's `navigate` to the library's `LinkProvider`, so the library's links follow it |

`@paco/ui` never imports from `@paco-drive/*` and never contains Drive words (file, folder, upload, space). The
check: if a component's name or props mention a file, it belongs to the app.

## `@paco/ui`: layers

```
ui/src/
  foundations/   the style foundation: theme.css.ts (tokens), type.css.ts, interaction.ts, breakpoints.ts,
                 accents, base.css.ts; and what Stack and Grid share (layout.ts, layout.css.ts, layout.context.ts)
  primitives/    what everything draws with, using only the foundations: Icon, Spinner, Heading, Text
    internal/    their private blocks, never exported: the tooltip, the overflow text
  components/    single-purpose controls: Button, TextField, Checkbox…; and LinkProvider, which the app wraps around them
    internal/    private building blocks of the components, never exported: the field frame…
  patterns/      compositions of components: Dialog, Menu, Toast, Notification, PageHeader, SettingsRow, LinkTile,
                 Table, SaveBar, EmptyState, StatusPage, AppFrame, AppHeader, SideNav
  layout/        Stack, Grid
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
  - `Heading`: `level` (1 to 6, the structure screen readers follow; required) and `size` (`"display"`,
    `"page-title"`, `"large-title"`, `"section"`, `"subsection"`; derived from the level by default, overridable).
  - `Text`: `size` (`"body"`, `"body-compact"`, `"body-large"`, `"label"`, `"number"` in Plex Mono), `tone`
    (`"primary"`, `"secondary"`, `"helper"`, `"error"`, `"disabled"`), `as` (paragraph, span) and `isTruncated`;
    defaults body, primary, paragraph.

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
- **Variants are recipes keyed by the variant's values.** A component declares them once in a `recipe` with the values
  of its string union as keys and calls it: `styles.root({ kind, size })`. Class names are never concatenated by hand.
- **States are React Aria's `data-*` attributes** in `selectors`, through the shared selectors of `interaction.ts`.
- **No raw values and no inline `style`,** except a value computed at runtime, such as a progress width.

## The component recipe

Every component and pattern lives in its own folder, named after it, with up to four files:

```
components/button/
  Button.tsx          the component, nothing else
  Button.props.ts     ButtonProps and every type its props need, the variant unions included
  Button.css.ts       its styles: a recipe for variants, plain styles otherwise
```

Each file exists only when the component has props or styles of its own. There is **no `index.ts` per folder**:
other files import the component file directly, and `ui/src/index.ts` is the only public entry, its exports grouped by
component with a blank line between groups. The library declares no enums: its variant values are string unions in
the props file (see the public API conventions), which the styles import as types. The only other files a component
may have are the data it draws, `Icon.paths.ts`; a context, either one the patterns around it provide,
`Button.context.ts` (a dialog's pending action disables its other buttons), or one a compound component gives its
parts, `Dialog.context.ts`; and the state it keeps outside React, `Toast.state.ts` (the queue an app makes once and
shows toasts from).

**Private building blocks** (`ui/src/components/internal/`) follow the same recipe. Such a block owns the root element
and every class it styles, and receives the rest as children, so no class crosses from one folder to another. It is
never exported from `index.ts`.

- **One component per file, named exports only,** never `export default`.
- **Props live in their own file,** with every type that composes them, so the component file holds only the
  component. React Aria props are picked by name (`Pick<AriaButtonProps, "onPress" | "isDisabled" | …>`), never
  copied and never inherited wholesale: every prop a component offers is written in its props file, and a new one is
  added by name when needed.
- **Variant props are string unions** (`kind="primary"`), not enums: see the public API conventions below. No
  boolean piles (`primary`, `small`, `danger`); a single on/off switch such as `isTruncated` stays a boolean.
- **Behaviour comes from React Aria Components.** We write markup and styles; focus, keyboard, Esc, outside press and
  screen-reader semantics are React Aria's. A component never reimplements them.
- **Text comes from the caller.** The library has no messages. Labels, titles and errors are passed in already
  translated, with `useIntl().formatMessage`, never as `<FormattedMessage>` elements. What a text prop accepts is
  in the public API conventions below.
- **Placeholders never carry needed information:** their colour is the low-contrast placeholder token of `DESIGN.md`,
  so anything a person needs goes in the label or the helper text.
- **No component is defined inside another component's file,** pages included: each has its own folder and is
  imported.

### Patterns are compound components

A pattern with several regions exposes them as parts, so the caller composes it instead of passing a dozen props.
A bar whose places are fixed, each holding at most one thing, takes them as props instead (`AppHeader`'s brand,
search, actions and progress; `SideNav`'s footer): there is no order to get wrong. Regions the caller stacks or
repeats are parts:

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
      kind="secondary"
      onPress={close}
    >
      Cancel
    </Button>
    <Button
      kind="primary"
      type="submit"
    >
      Create
    </Button>
  </Dialog.Actions>
</Dialog>
```

The same goes for `PageHeader` (`.Crumbs`, `.Title`, `.Meta`, `.Actions`), `SettingsRow` (`.Text`, `.Controls`),
`AppFrame` (`.Header`, `.Side`, `.Content`) and `Table`, and for the layout components `Stack` and `Grid`
(`.Item`). Parts live in the component's folder, one file each, and are attached to the component in its own file.

### Pages compose, they do not style

Text in pages comes from `Heading` and `Text`, spacing from the layout components once the first page brings them,
everything else from patterns. A page or feature component has a `.css.ts` only for what is truly its own.

## `@paco/ui`: public API conventions

The rules every exported component follows, decided on 2026-12-31 after three reviewers used the library in a vacuum
and reported its friction. The library is changed to follow them step by step (see the newest plan); a new component
follows them from the start. Each rule says the problem it solves.

### Values and types

- **Variant values are string unions, never enums.** `kind="primary"`, `size="md"`, `display="chips"`. The editor
  completes them, a caller imports nothing, and a typo still fails to compile. This is what React Aria, Radix, MUI,
  Chakra, Mantine, Spectrum and Carbon do. Enums stay for the code of the apps, not for the library's props.
- **Every type a public prop uses is exported** from `index.ts`, so a caller can name it (`SelectOption`, not
  `SelectProps["options"][number]`). The structure check enforces it.
- **A choice returns the caller's own object.** Options are any objects that have at least `value` (a string) and
  `label`, and may carry anything else. The component is generic over them: `Select` takes `options: T[]` and gives
  `onChange(option: T | null)`; `Multiselect` gives `T[]`. So a caller gets the whole object back, typed, with no
  lookup and no cast. The chosen option is recognised by its `value`, not by identity, so an object rebuilt from the
  server still matches. Every component that returns a choice works this way (select, multiselect, segmented control,
  swatch picker, checkbox group, chip group).
- **A text that may not fit wraps, or is cut with its tooltip:** every such component takes `isTruncated`
  (`Responsive<boolean>`, one prop for all its texts) with a default that reads right on its own, and draws the text
  through the private `OverflowText`, the one owner of the rule: one line, an ellipsis, and the whole text in the
  library's tooltip only while it is cut. A field's value is always one line, as an input's is.
- **Empty has one meaning per kind of value,** as in the other libraries: text is `""`, never `null` (a native input
  refuses `null` and forms start from `""`); a single choice or a number is `null` (a number field never hands out
  React Aria's `NaN`); several choices are `[]`. `undefined` means "not controlled", as in React. `placeholder` is an
  optional string, never `null`: it is not a value.

### Names

- **`color`, never `colour`,** in every identifier: props, types, tokens. It is the CSS word and what every other
  library uses; prose may keep British spelling.
- **`color` is a hue, `tone` is a role.** A tag or a chip takes `color="gray" | "accent" | "red"…`; running text
  takes `tone="primary" | "secondary" | "helper" | "error"…`. One prop name never means two different sets.
- **A destructive action is `kind="danger"`,** on a button and on a menu item alike (`kind?: "default" | "danger"`).
  The red of a tag stays a hue and the error of a text stays a tone.
- **A field's choices are `options`, typed `XxxOption`** (`SelectOption` for select and multiselect,
  `SegmentedOption`, `SwatchOption`, `CheckboxOption`). A component that shows chosen values, such as the removable
  chips of a chip group, is a field too: `value` and `onChange`, with each object's own colour and disabled state.
- **Booleans: `is*` for a state or a mode, `has*` for an optional part** (`isTruncated`, `hasSteppers`,
  `hasPasswordToggle`).
- **Sizes are the same strings everywhere,** `"sm" | "md" | "lg"` (and `"xl"` where it exists). A heading's sizes
  are the exception: they are named type levels (`"section"`, `"page-title"`), not steps of one scale.
- **A heading's level is a number,** `level={2}`, as in React Aria, Spectrum and Chakra.
- **Props are named interfaces where they can be,** so a hover shows one readable name; a `type` stays where an
  alternative needs it (a button with a label or with an icon alone).
- **Each component's default is the one that reads right on its own,** and the props comment says it. A chosen chip
  is accent by design while a tag starts gray: a deliberate difference, not drift.

### Surface

- **The library exports one way to reach each thing.** A compound part is reached through its pattern
  (`Dialog.Header`), never also exported alone as a component; its props type is exported like every other
  (`DialogHeaderProps`). A props type exists only when there are props.
- **Accents are public by name, private by value.** The library exports the `Accent` type, the attribute that sets
  it and, for each accent, the two colours a picker shows (`ACCENT_SWATCHES`); the full palettes stay inside.
- **Every component forwards `data-*` attributes to the element its `ref` reaches,** for tests and analytics, and
  nothing else of the DOM: the surface stays closed. A test finds the very element it presses or types in, even when
  the component wraps it (the button inside an icon-only button's tooltip). Two exceptions: a checkbox's or a
  switch's `ref` reaches its hidden input, for focus and form libraries, while its `data-*` go to the row a person
  presses; a group (checkbox group, segmented control, swatch picker) takes both on the group, since its choices are
  its own options.
- **No `className` and no `style` from outside.** Placement and spacing come from the layout components, on the
  spacing scale, so every screen stays coherent; what they cannot do is the caller's own element.
- **One `Stack` lays out in a column or a row:** `direction`, `align`, `justify`, `isWrapping` and `gap` from the scale;
  `as` makes it a landmark, a list or a list item, and `Stack.Item` wraps a child that takes the room left or is an
  `li`. A grid is its own component.
- **The library's links move the app as the app says:** every link (`SideNav.Item`, the crumbs, `LinkTile`) is a
  React Aria link; the app hands its own `navigate` once to `LinkProvider`, as MUI or Chakra take the app's link
  component. The library knows nothing of what is behind it; without a `LinkProvider` the links load the page.
- **One `Grid` lays out equal columns:** `columns` and `gap` are required, as a Stack's gap is; `columns` and a
  `Grid.Item`'s `span` take one value or one per breakpoint (`Responsive`, mobile first, `sm` required), and the
  component writes all five breakpoints, so a grid inside a cell never inherits the outer one's columns. `gap="hairline"` is 1px.
  Start lines, offsets and columns with a minimum width wait for a page that needs them. A Stack's `direction` or `gap`
  that changes with the width would take the same path, breakpoint variables in place of a recipe variant, when a
  page first needs it. A `Stack.Item` or `Grid.Item` in a layout rendered as `ul` or `ol` is an `li` by itself, and
  either may be a landmark (`aside`). A cell never spans more than its grid's columns at that width: the grid tells
  its cells its count.
- **A dialog that holds a form makes the form itself:** `<Dialog onSubmit={…}>` wraps its parts in a form, so Enter
  submits, the page does not reload and the body still scrolls, with no form written by the caller. While its action
  runs, `isPending` keeps it open, disables its other buttons and ignores a second submit.
- **A menu opens from the library's button,** passed as `trigger`. Only a developer can pass something else, and it
  shows at the first click, so the types do not try to forbid it.

### Fields

- **Every component hands out its `ref`,** on its main element: the input of a field, the button of a button. In
  React 19 `ref` is a plain prop. A caller needs it to focus the first wrong field or to plug in a form library.
- **Every control that can sit in a form shares one contract,** the exported `FieldProps`: `label`, `helpText`,
  `errors`, `isRequired`, `hasAsterisk`, `optionalText`, `isDisabled`, `name`, `onBlur`, `onFocus`. Text field, number
  field, select, multiselect, checkbox, checkbox group, switch, segmented control and swatch picker all take it (a
  checkbox's label is its children), so a new field cannot drift from its neighbours.
- **An error is written once:** a field is in error when `errors` holds at least one message: one string, or a list
  shown one per line (`FieldErrors`); `""` and `[]` are none. There is no separate `isInvalid` to keep in step with
  it.
- **"Required" is written once:** `isRequired` makes the field required and shows the asterisk. `hasAsterisk` and
  `optionalText` say how the product marks its fields, whatever this field's state: whether a required field shows
  the asterisk (on by default), and what a field that is not required shows beside its label, such as "(optional)".
  So `isRequired={b} hasAsterisk={false} optionalText="(optional)"` shows the right mark as `b` changes.

### Text

- **Running text takes any JSX.** `Text`, `Heading` and a checkbox's label accept `ReactNode`, so `{n} books`,
  `<strong>` and a link inside the text all work.
- **Labels take text and numbers only.** A button, a menu item, a tag or a chip accepts `LabelText` (strings and
  numbers, interpolation included: `Invite {n}`), never elements: a label stays a label, and the library reads its
  plain text itself (for typing a letter to jump to an item) without asking for a `textValue`. The label of an option
  (a select's, a chip group's) is data, so it is a plain string.
- **Text a component needs and cannot see is required,** never defaulted: the ×'s `closeLabel`, an icon-only
  button's `label`. A default in one language would sit unnoticed in an app in another, as Radix chooses too.

### Behaviour

- **A dialog can be made not dismissable:** `isDismissable` (true by default) turns off Esc, the scrim and the × at
  once, for example while its action runs (`isDismissable={!isDeleting}`).
- **Menu items keep their own action.** Most libraries do so (MUI, Radix, Chakra, Mantine); a menu-level `onAction`
  would only pay off for menus built from data, and a `.map` covers those.
- **A field's options are data, a menu's items are children.** A component that returns a value takes its choices
  as an array of options; a list of commands, each doing its own thing (icons, danger, separators), takes its items
  as children.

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
  the contract's exact string for API enums, the real tag for element enums (`"h1"`, `"p"`).
- **Enums are for the apps, not for `@paco/ui`.** The library's props take string unions (`kind="primary"`), as its
  public API conventions say; an app passes its own enum values where they match.
- **Enums replace `as const` arrays, where they make sense.** When one only gets in the way, a string literal union is
  the plain choice.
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
- in `ui/src`, an app's domain word or an app concern (routing, fetching, persistence, translation), comments
  included: the library is agnostic of the apps that use it (icon names excepted);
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
- **Comments say why, briefly.** No banners, no restating the code. In the library, a comment on an export or on a
  prop is JSDoc (`/** … */`), so the editor shows it on hover; comments inside the code stay `//`.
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
