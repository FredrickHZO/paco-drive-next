---
name: Paco Drive
description: The household's files, at home. A formal, quiet drive for a family's own server.
colors:
  background: "#ffffff"
  layer-01: "#f3f3f3"
  layer-02: "#ffffff"
  layer-accent-01: "#e1e1e1"
  layer-hover-01: "#e8e8e8"
  field-01: "#f3f3f3"
  field-hover-01: "#e8e8e8"
  border-subtle-01: "#e1e1e1"
  border-strong-01: "#909090"
  border-disabled: "#c9c9c9"
  text-primary: "#131313"
  text-secondary: "#575757"
  text-helper: "#575757"
  text-placeholder: "#acacac"
  text-disabled: "#acacac"
  text-on-color-disabled: "#909090"
  text-on-color: "#ffffff"
  text-error: "#d11b41"
  icon-primary: "#131313"
  icon-secondary: "#575757"
  shell: "#131313"
  text-on-shell: "#f3f3f3"
  shell-secondary: "#c9c9c9"
  shell-hover: "#3d3d3d"
  shell-pressed: "#575757"
  evergreen: "#004a30"
  evergreen-hover: "#003823"
  evergreen-active: "#002a19"
  evergreen-link: "#237a57"
  evergreen-highlight: "#dff7ea"
  evergreen-on-shell: "#237a57"
  button-secondary: "#3d3d3d"
  button-disabled: "#c9c9c9"
  button-secondary-hover: "#262626"
  button-secondary-active: "#131313"
  button-danger-hover: "#a4002d"
  button-danger-active: "#77001e"
  button-warning: "#f6d732"
  button-warning-hover: "#c6ac06"
  button-warning-active: "#a79000"
  focus-danger: "#d11b41"
  focus-warning: "#857300"
  layer-active-01: "#c9c9c9"
  support-error: "#d11b41"
  support-success: "#028b36"
  support-warning: "#f6d732"
  support-info: "#00809a"
  notification-error-bg: "#ffefef"
  notification-success-bg: "#e2fbe5"
  notification-warning-bg: "#fbf4d4"
  notification-info-bg: "#e2f8ff"
  progress-track: "#e1e1e1"
  toast: "#131313"
  text-on-toast: "#f3f3f3"
  toast-secondary: "#c9c9c9"
  toast-raised: "#3d3d3d"
  toast-pressed: "#575757"
  toast-error: "#fa4d56"
  toast-warning: "#f1c21b"
  toast-success: "#42be65"
typography:
  heading-07:
    fontFamily: "IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "54px"
    fontWeight: 300
    lineHeight: "64px"
  heading-06:
    fontFamily: "IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "42px"
    fontWeight: 300
    lineHeight: "50px"
  heading-05:
    fontFamily: "IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: "40px"
  heading-04:
    fontFamily: "IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: "36px"
  heading-03:
    fontFamily: "IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: "28px"
  heading-compact-02:
    fontFamily: "IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "22px"
  heading-compact-01:
    fontFamily: "IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "18px"
    letterSpacing: "0.16px"
  body-02:
    fontFamily: "IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  body-01:
    fontFamily: "IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "0.16px"
  body-compact-01:
    fontFamily: "IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "18px"
    letterSpacing: "0.16px"
  label-01:
    fontFamily: "IBM Plex Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
    letterSpacing: "0.32px"
  code-02:
    fontFamily: "IBM Plex Mono, Menlo, Consolas, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "0.32px"
rounded:
  none: "0px"
  pill: "12px"
  round: "50%"
spacing:
  "01": "2px"
  "02": "4px"
  "03": "8px"
  "04": "12px"
  "05": "16px"
  "06": "24px"
  "07": "32px"
  "08": "40px"
  "09": "48px"
  "10": "64px"
  "11": "80px"
  "12": "96px"
components:
  button-primary:
    backgroundColor: "{colors.evergreen}"
    textColor: "{colors.text-on-color}"
    typography: "{typography.body-compact-01}"
    rounded: "{rounded.none}"
    padding: "0 64px 0 16px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.evergreen-hover}"
  button-primary-active:
    backgroundColor: "{colors.evergreen-active}"
  button-secondary:
    backgroundColor: "{colors.button-secondary}"
    textColor: "{colors.text-on-color}"
    rounded: "{rounded.none}"
    height: "48px"
  button-tertiary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.evergreen}"
    rounded: "{rounded.none}"
    height: "48px"
  button-danger:
    backgroundColor: "{colors.support-error}"
    textColor: "{colors.text-on-color}"
    rounded: "{rounded.none}"
    height: "48px"
  button-warning:
    backgroundColor: "{colors.button-warning}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.none}"
    height: "48px"
  text-field:
    backgroundColor: "{colors.field-01}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-compact-01}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  folder-tile:
    backgroundColor: "{colors.layer-01}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.none}"
    padding: "16px"
    height: "64px"
  file-row:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-compact-01}"
    height: "48px"
  file-row-selected:
    backgroundColor: "{colors.evergreen-highlight}"
  header:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.text-on-shell}"
    height: "48px"
  tag:
    backgroundColor: "{colors.layer-accent-01}"
    textColor: "{colors.text-primary}"
    typography: "{typography.label-01}"
    rounded: "{rounded.pill}"
    height: "24px"
---

# Design System: Paco Drive

The complete reference is the design-system document (`.impeccable/mocks/boards/paco-drive-design-system.html`, kept out of
git, published to the owner as a private page). It has 17 sections and every screen at desktop, tablet and phone widths.
This file holds the binding rules and tokens the code must follow. Where the two disagree, this file wins and the
document is fixed.

## Overview

**Creative North Star: "The Household Ledger"**

Paco Drive looks like a well-kept register: formal, square, quiet, and exact. It borrows the grammar of an
enterprise design system (a 2x grid, square corners, a productive type scale, layered grays, one accent) and makes
every component its own. The household should trust it on sight. Nothing is decorative, every number is real, and the
state of every upload is one action away.

Its bolder side appears only where it helps: large clickable folder tiles with a single arrow, big light figures on the
Transfers page, the dark header. The rest of the interface stays white and calm, and a screen at rest shows one
saturated colour.

Rejected, and never to return: application shells with side and right panels, dark mode, rounded "friendly" cards,
gradients, glassmorphism, emoji, and decorative illustrations. The old Paco Drive frontend is an anti-reference.

**Key Characteristics:**
- Square corners everywhere, except avatars, toggles and tags.
- A dark 48px header carries the name, the search and the account. A thin transfer line runs under it.
- White pages. Gray appears only on fields, tiles and bands that must stand apart.
- One accent per person (Evergreen by default). Status colours never change.
- IBM Plex Sans for text, IBM Plex Mono for every size, percentage and code.
- One responsive page per screen: phones and tablets rearrange it and never lose a feature.

## Colors

A white, gray and near-black base with one deep accent. The accent marks what can be acted on, and status colours
mark what needs attention.

### Primary
- **Evergreen** (#004a30): the default personal accent. Used for the primary button, selection, focus, progress
  fills, active navigation and the selection bar. Hover is #003823.
- **Evergreen Link** (#237a57, 5.26:1 on white): links and text buttons.
- **Evergreen Highlight** (#dff7ea): selected rows and tiles, drop targets.

### Personal palette
Each person can choose their accent in Account › Appearance. The choice is kept **on the device**, like the language.
Each entry defines the same four roles (button/interactive, link, highlight, hover), with contrast checked to WCAG AA:

| Accent | Interactive | Hover | Pressed | Link | Highlight | Transfer line |
|---|---|---|---|---|---|---|
| Evergreen (default) | #004a30 | #003823 | #002a19 | #237a57 | #dff7ea | #237a57 |
| Persimmon | #b45300 | #893e00 | #632a00 | #893e00 | #fff0e8 | #e16900 |
| Rust | #b2532b | #8d3913 | #692401 | #8d3913 | #fff0ea | #d4724a |
| Plum | #9356a6 | #733c83 | #542761 | #733c83 | #fbeeff | #b374c6 |
| Petrol | #1c7f9b | #006178 | #004456 | #006178 | #e3f7ff | #439eba |
| Moss | #6d7c18 | #525e00 | #3a4200 | #525e00 | #f1f7e0 | #8a9a3d |

The transfer line uses step 50 of the colour, one step lighter than the buttons, so it stands out under the dark
header.

### Status
- **Crimson** (#d11b41): errors, failed transfers, destructive buttons. Background #ffefef.
- **Lemon** (#f6d732): warnings and paused transfers. Background #fbf4d4.
- **Signal Green** (#028b36): success. Background #e2fbe5.
- **Cyan** (#00809a): information. Background #e2f8ff.

### Neutral
- **Paper** (#ffffff): every page.
- **Layer** (#f3f3f3): fields, tiles, the open transfers band.
- **Rule** (#e1e1e1): subtle borders, progress tracks, gray tags.
- **Ink** (#131313): text and the header.
- **Graphite** (#575757): secondary and helper text, secondary icons.

### Named Rules
**The One Accent Rule.** A screen at rest shows one saturated colour: the person's accent. Status colours appear only
when something needs attention.

**The Fixed Status Rule.** Errors stay crimson, warnings and paused transfers yellow, success green and information
cyan, whatever accent is chosen. A warm accent is the person's choice, never a reason to restyle a status.

**The Accent-Tag Rule.** Accent tags are outlined (white fill, 1px interactive border), so they never read as success tags.

## Typography

**Sans:** IBM Plex Sans (Helvetica Neue, Arial). It is neutral and precise, and the light 300 weight gives the large
titles their calm.
**Mono:** IBM Plex Mono (Menlo, Consolas). Used for every number a person compares: sizes, percentages, quota, dates
in the transfer cards, support codes.

### Hierarchy
- **Display** (heading-07, 300, 54/64): sign in.
- **Page title** (heading-06, 300, 42/50): the open folder, Transfers, Trash, Links; on phones heading-04 (28/36).
  A long one wraps, or is cut where the page asks (see Wrap or cut).
- **Large title** (heading-05, 400, 32/40): status pages; heading-04 (28/36) on phones.
- **Section** (heading-03, 400, 20/28): "Folders", "Files", dialog titles.
- **Compact headings** (600, 16/22 and 14/18): file names in cards. Notification and toast titles are body text in
  600, 14/20, since the text runs on after them.
- **Body** (body-01 14/20, body-compact-01 14/18, body-02 16/24): text, table cells, menus, buttons.
- **Label** (label-01, 12/16, 0.32px): field labels, metadata, helper text.
- **Numbers** (code-02, Plex Mono 14/20): every size, percentage and code.

### Headings and text in pages

Pages never style text. Two library components carry the scale:

- **Heading:** `level` 1–6 (the structure screen readers follow; required) and `size` `"display"`, `"page-title"`,
  `"large-title"`, `"section"` or `"subsection"`. The size follows the level by default (1 page-title, 2 section,
  3–6 subsection) and can be changed; large-title is never a default, status pages ask for it.
- **Text:** `size` `"body"` (default), `"body-compact"`, `"body-large"`, `"label"` or `"number"` (Plex Mono); `tone`
  `"primary"` (default), `"secondary"`, `"helper"`, `"error"`, `"disabled"`; on a dark surface (by itself inside
  the header) primary is gray 10, secondary and helper gray 30; `as` `"p"` (default) or `"span"`; `isTruncated` (see
  below). Its text may hold numbers and elements (`{n} items`, `<strong>`).

**Wrap or cut.** Every text of the library that may not fit either wraps or stays on one line cut with an ellipsis,
the whole text then in the library's tooltip while it is cut; never cut without it. Each component takes
`isTruncated`, at every width or per breakpoint. By default only what is one line tall is cut: tags, chips, a
select's value and placeholder, the side column's items and link tiles; everything else wraps, page titles and
buttons included. What follows a text, such as a field's mark or a notification's links, stays beside the
ellipsis.

Sizes are binary (1 GB = 2^30 bytes) and every date, number and size is formatted with `Intl` in the chosen language.

## Layout

- **Grid:** 16 columns from lg, 8 on md, 4 on sm, 32px apart, on the 2x grid. Spacing comes only from the spacing scale
  (2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96). `Grid` lays out equal columns, at every width or per breakpoint
  (`columns={{ sm: 1, md: 3, lg: 4 }}`, a breakpoint left out takes the next smaller one's), a step of the scale apart
  or a `"hairline"` (1px, so gray tiles are parted by a white line); `Grid.Item` takes several columns
  (`span={{ sm: "full", lg: 3 }}`) or is a list item. On the desktop the side column takes 3 columns and the content
  13. Folder tiles are 1, 3 and 4 per row (sm, md, lg); the file grid 2, 4, 5 and, from xlg, 6.
- **Stack:** children in a column (the default) or a row, a step of the spacing scale apart (`gap={6}` is 24px).
  `align` places them across the direction (start, center, end, stretch by default, baseline), `justify` shares the
  room along it (start by default, center, end, between), and `isWrapping` lets a row go on to new lines with the same
  gap. `as` makes it a landmark, a list or a list row (`div` by default, `section`, `nav`, `ul`, `li`…). `Stack.Item` wraps one child
  that takes the room the others leave (`isGrowing`, such as a search field beside its buttons) or is a list item
  (`as="li"`). Pages lay out with it, never with margins of their own.
- **Frame:** dark header (48px) and a 4px transfer line under it. Below them, a plain page list in the left column
  (My drive, Transfers with live percentage and red dot, Links, Trash, then the space used at the bottom), and the
  content. There is no folder tree and no right panel.
  - **Place:** the header runs edge to edge and stays at the top while the page scrolls under it. The page sits
    between margins of 16px on phones and 32px from md, and stops growing at 1584px, centred. From lg the side
    column takes 3 of the 16 columns, as tall as the screen under the header, and the content 13; the content's
    first text starts 24px under the header.
  - **Below lg:** the side column is a menu. A 48px menu button at the header's left edge opens it inside the page,
    under the header, edge to edge on the lightest gray, its rows within the page's margins, and pushes the content
    down; the button turns into a ×, its tooltip saying so, and choosing a page closes it. The app may hold the
    menu's state itself, to close it when the page changes some other way.
  - **Behaviour:** `AppFrame` lays the page out from three parts (the header, the side column, the content) and holds
    the menu's state. `AppHeader` is the dark bar with the brand, the search, the actions and a line along its bottom
    edge, over the page; alone, it is the header of a page with no navigation. `SideNav` lists the pages as links,
    each with an optional value at the right (`detail`, in Plex Mono) and a red dot (`hasAlert`), and a footer at
    the bottom.
- **Breakpoints:** sm 320–671 (phones), md 672–1055 (tablets), lg 1056–1311, xlg 1312–1583, max 1584+.
- **Phone (sm):** menu button, the "Paco Drive" wordmark without the symbol, search and avatar. A back link to the
  parent folder replaces the breadcrumb. A single "+" opens Upload files, Upload a folder and New folder. File rows
  are 64px on two lines. Logical blocks are 48px apart. Dialogs and menus stay as on larger screens: phone-specific
  patterns such as sheets from the bottom edge wait for the phone app. The account menu and the open transfers open
  inside the page and push the content down.
- **Tablet (md):** the desktop composition with fewer columns. The transfers band keeps its summary on the left
  (220px) and one column of cards.
- **Touch:** targets at least 44 × 44px, and nothing depends on hover. On phones every button and field is 48px
  tall (the large size); the 32px and 40px sizes exist from tablets up. No invisible enlarged touch areas: two of them
  side by side would catch each other's taps.
- **Motion:** one curve for everything, `cubic-bezier(.2, 0, .38, .9)` (fast start, soft stop). Colour changes (hover,
  press) take 110ms; panels, menus and dialogs open in 240ms; the spinner turns once every 690ms, at an even speed
  (the curve would make it pulse). With reduced motion every duration is zero.

## Elevation & Depth

The interface is flat and uses tonal layers: white page, #f3f3f3 layer, #e1e1e1 accent layer. Only things that float
above the page cast a shadow.

**Shadow Vocabulary:**
- `0 2px 6px rgba(0,0,0,.3)`: dialogs, toasts and the drag label. Nothing else.

**The Flat List Rule.** Everything that floats over the page as a list or a panel (row menu, account menu, select
list, search suggestions, filter panel) is white with a real 1px gray 50 border (`border-strong-01`) and no shadow. The
border is a border, not an inset shadow, so a highlighted row never covers it.

**The Flat Band Rule.** Content that opens inside the page (the transfers band, the phone account menu, filter panels)
casts no shadow. It is a light gray band with white blocks, and it pushes the content down.

## Shapes

Square corners (0px) everywhere: buttons, fields, tiles, cards, dialogs, menus. The only round shapes are the avatar
(circle), toggles (12px), tags (12px pill) and the video scrubber knob. Borders are 1px. Selection and focus use a 2px
inset ring in the accent.

## Icons

Four sizes, never others. `Icon` takes `size` (Sm by default); each component that holds an icon picks its own.
Lines are drawn on a 24-unit grid with square caps: 1.5 units at Sm and Md, 1.25 at Lg, 1 at Xl, so large icons do
not look heavy.

| Size | Value | Where |
|---|---|---|
| Sm | 16px | Inside controls: buttons, fields (password eye, error warning), menu items, chips, sort arrows, table rows |
| Md | 20px | The frame: dark header, side navigation, folder tiles, notifications and toasts |
| Lg | 32px | Empty states, status pages on narrow screens, large tiles |
| Xl | 48px | Status pages on wide screens |

## Components

- **Buttons:** 48px (lg), 40px (md) and 32px (sm), label left and icon right, square. Kinds are primary (accent),
  secondary (#3d3d3d), tertiary (outlined accent), ghost (text), danger (crimson) and warning (yellow with dark text).
  Danger is for actions that cannot be undone without the trash; warning for actions that stop or pause something the
  person started, such as pausing every upload. In dialogs, buttons fill the bottom edge with the main one on the
  right. Inside, 16px on the left and 64px on the right at every size, so labels line up whatever the size; the icon
  sits 16px from the right edge, and a label that wraps gets 8px above and below (4px at 32px, where 8px would not fit). **Icon-only buttons** (the ⋯ on a
  tile, the × of dialogs and notifications, the phone menu) are square, as wide as they are tall, with a 16px icon in
  the middle and a name that shows as a tooltip on hover and focus; same kinds and states, except that a ghost
  icon-only button draws its icon in ink (`icon-primary`), not in the accent. **Tooltip:** ink (#131313) with gray 10
  text in label-01, 4px by 8px inside, 8px under the button, fading in over 110ms. It appears 100ms after the
  pointer reaches the button, at once when the pointer moves on to the next button or keyboard focus lands on it, and
  leaves at once when the pointer or the focus leaves or Esc is pressed. Pressing the button hides it until the pointer
  comes back; a disabled button has none. States, as in section 11 of the design document:
  - **Hover:** one step darker on the scale (primary, secondary, danger); tertiary fills with the accent; ghost gets
    a light gray layer.
  - **Pressed:** one more step darker than hover, only while the pointer or key is held down (tertiary: the pressed
    accent; ghost: `layer-active-01`).
  - **Focus:** a 2px inset ring with a 1px white line inside it, in the accent. Danger and warning keep their own
    colour: a crimson ring (`focus-danger`) and a dark yellow one (`focus-warning`).
  - **On the dark bar:** a ghost button on a dark surface (by itself inside the header) draws in gray 10 ink, hovers to #3d3d3d, presses to
    gray 60 (#575757) and shows a gray 10 outline inside its edge for the keyboard; primary, secondary, danger and
    warning carry their own fill and look the same anywhere; tertiary is for light surfaces.
  - **Disabled:** primary, secondary, danger and warning get a gray 30 fill (`button-disabled`) and gray 50 text
    (`text-on-color-disabled`). Tertiary and ghost stay transparent with gray 40 text (`text-disabled`); tertiary
    keeps a gray 30 border (`border-disabled`). No hover; on hover the pointer becomes the not-allowed cursor.
  - **Loading:** while waiting for the server a small spinner replaces the icon on the right, in the button's text
    colour; the label stays and the width does not change. The button cannot be pressed again, and the pointer shows the
    progress cursor. With reduced motion
    the spinner does not turn.
  - **Labels** wrap by default: a label too long for its width goes onto two lines and the button grows; cut only
    where the page asks, with its tooltip. Labels stay short, one to three words.
  - **Behaviour:** pressing with the mouse, a finger, Enter or Space fires the button's action; a disabled or pending
    button fires nothing. Inside a form a button can submit it. What the action does is the caller's choice.
- **Text field and number field:** library components configured field by field through props; both share one frame.
  - **Frame:** label above (12px), the box (gray fill, 1px bottom rule, 40px from tablets up and 48px on phones),
    and one line under it for help or error. On hover the fill becomes `field-hover-01` (#e8e8e8).
  - **Text field types:** text, password, email, URL, phone and search. Same look; the phone shows the matching
    keyboard.
  - **Number field:** takes numbers in the format of the interface language (1,000 in English, 1.000 in Italian).
    An optional unit sits after the box ("GB", "days"). Optional − and + buttons sit at the end of the box, off by
    default. Integers or decimals, as the format options say; optional minimum, maximum and step. Behaviour: the up and
    down arrows and the − and + change the number by one step, and − or + turns off at the limit; a number is kept exactly
    as typed, never rounded to the step, and one past a limit is brought back to the limit when it is confirmed (Enter,
    the arrows, − or +, or leaving the field); the mouse wheel never changes the number; an empty field
    has no value (null).
  - **Required or optional:** `isRequired` makes a field required and shows a red asterisk after the label, unless
    `hasAsterisk={false}`; a field that is not required may show a lighter text after the label, such as
    "(optional)", passed in by the caller (`optionalText`). **Paco Drive marks its optional fields** and leaves the
    required ones unmarked: every field passes `hasAsterisk={false} optionalText="(optional)"`, and `isRequired`
    follows the field's state. A field whose requirement changes shows the right mark by itself. A field is in error while it has at least one message in `errors`.
  - **Password reveal:** password fields have an eye button at the end of the box that shows and hides the text
    ("Show password", "Hide password" for screen readers). On by default; a field can turn it off.
  - **Error:** a 2px crimson ring, a warning icon at the end of the box (before the eye or the −/+ buttons), and the
    messages in place of the help text, one per line. The red ring stays while the field is focused, so a selected
    field never looks fixed when it is not.
  - **Disabled:** gray text inside the box, no bottom rule, the not-allowed cursor on hover; the label and the help
    keep their colours.
  - **Spacing:** 8px between the label and the box, 4px between the box and the line under it.
- **Checkbox:** a 16px square, label on the right; the whole row is the target. Ticked: accent fill, white tick.
  States: off, on, mixed ("some selected", for a header over a list), hover (the box gets `layer-hover-01`), focus
  (2px accent outline), disabled (gray 30 border, gray 40 label, not-allowed cursor on the box too), error in a group
  (crimson border and a message under the group). On phones the row is 48px tall. Behaviour: a click anywhere on the
  row or Space turns it on or off; "mixed" is set by the caller, and a click on a mixed box turns it on. Read only: the box looks as
  usual but reacts to nothing, with the normal cursor and no hover. On phones the rows of a group touch. A group has a
  label with its asterisk or optional text, the checkboxes, and its help or errors under them; the caller passes its own objects as options (value, label,
  optionally disabled) and gets the checked ones back. A checkbox on its own is a field too: its label (any text,
  a link included), its mark, and its help or errors under it.
- **Switch:** as in Carbon. The label sits above, like a field's label (12px, 8px above the switch); under it the
  48 × 24px track and, after it, the optional state text ("On"/"Off", passed by the caller); the help under them, 4px
  down. Off: gray 50 track; on: the accent; the white 16px knob sits 4px inside and moves 24px in 110ms. Hover takes
  the track one step darker (gray 70 off, the accent's hover on); focus is a 2px accent outline; disabled is a gray 30
  track and gray state text, the label and help keep their colours. The state texts share one place, so flipping
  never moves anything. On phones the row is 48px tall. For settings that apply at once, never for a choice that needs
  a Save. Behaviour: a click on the label, the track or the state text, or Space, flips it, and the caller applies
  the change at once; the empty space beside it does nothing; read only reacts to nothing, with the normal cursor. A
  settings row with its text on the left and the switch on the right is the settings row's job: it holds a switch
  with no label of its own.
- **Segmented control:** two to four segments, 40px (48px on phones), 1px gray 50 border. The chosen segment is filled
  with ink (#131313) and white text, so the accent stays for actions. Hover: half-step gray; focus: 2px accent inside;
  arrow keys move the choice. A segment shows text, or an icon alone whose name shows as a tooltip, as on icon-only
  buttons. An optional label with its asterisk or optional text sits above, help or errors under, as on fields.
  Behaviour: the caller passes its own objects as options (value, label, optional icon) and gets the chosen one
  back; none is chosen until the first choice, then one always is; a click or the arrow keys change it; disabled and
  read only change nothing.
- **Colour choice:** a radio group of tiles: swatch (the colour and its highlight), name, and a tick when chosen.
  Chosen: 2px accent ring and highlight fill; hover: half-step gray. Tiles wrap when narrow; the tick keeps its column.
  The caller passes its own objects as options (value, label, color, highlight) and gets the chosen one back; the
  library knows no palette. An optional label with its asterisk or optional text sits above, help or errors under. Disabled: gray names, and the chosen tile keeps a gray ring without the highlight. Behaviour:
  a click or the arrow keys change the choice; disabled and read only change nothing.
- **Select and multiselect:** closed, the field frame with a chevron. Open, a flat list right under the field on every
  screen, phones included: white, 1px gray 50 border, no shadow, 40px items (48px on phones), the chosen item bold with
  a tick. The multiselect list has a checkbox per item, the checkbox's own, and stays open while ticking. Its box shows
  the choices as gray tags in the list's order, not removable (the box is the button that opens the list; a choice is
  taken back by unticking it): one tag per choice (the default), past a limit (2 by default) the others fold into a
  "+N" ink tag; or a single ink tag with the count. The list shows at most eight items, then scrolls; it opens above the field when there is no room
  below. In the box the warning comes before the chevron, and a click anywhere on the box opens the list. Behaviour:
  the caller passes its own objects as options (each with a value, a text and optionally disabled, plus anything
  else) and gets the chosen objects back; it may hold the choice (none is allowed; a placeholder then shows); a
  chosen object is recognised by its value, so one rebuilt from a server still matches, and a value that is not
  among the options counts as no choice; a click, Enter, Space or Down opens the list; the arrows move, Enter chooses,
  Esc or a click outside closes; typing a letter jumps to the matching item.
- **Chip:** a 24px pill for a choice the person made. Two kinds, each with button-like states:
  - **Removable:** only the × is a control (hover, pressed, focus ring, disabled). Under the pointer its 16px circle
    takes a share of the chip's text colour, 15% on hover and 30% pressed, so the × stands out on every colour, Ink
    included; a disabled chip is gray whatever its colour, like a disabled selectable chip. It has no "on": being there means
    chosen, and removing it is the way off. Removable chips live in a group, side by side and wrapping, with an
    optional label above. Behaviour: the × removes its chip, and so do Delete and Backspace on a chip focused from the
    keyboard (the arrows move between chips); the group is a field in its value, handing back the list left after
    the removal (`value` and `onChange`, the caller's own objects), or holding its own list from `defaultValue`; a
    disabled chip cannot be removed. A long label is cut with its tooltip, or wraps.
  - **Selectable:** the whole chip toggles. Off: gray 20; hover gray 30; pressed gray 40; focus: 2px accent ring
    outside; on: its colour and a tick, so on never relies on colour alone; disabled: gray text, not-allowed cursor,
    and gray even when on. Under the pointer a chip that is on keeps its colour, one step darker; focus is an outline,
    so it shows on every colour. A long label is cut with its tooltip, or wraps. Behaviour: a click, Space or Enter flips it; the caller may hold the state; its colour when
    on is a prop, Accent by default.
  - No action chip: the small ghost button does that job.
- **Colours for tags and chips:** one prop, `color` (`"gray"`, `"accent"`…); without it a tag or chip is gray. Named by
  hue, not meaning: Gray (default; neutral), Accent (what is active; the default "on" colour of selectable chips),
  Green, Yellow, Red and Cyan (in tags they mean success, attention, error and information), Ink (counts such as
  "+N"). Every colour keeps 13:1 contrast or more for its text. A tag is never wider than its column: a long text is
  cut with its tooltip, or wraps and the tag grows.
- **Interaction states, everywhere:** hover is the half-step gray (`layer-hover-01`, #e8e8e8), press is one step
  darker (gray 20, `layer-accent-01`), keyboard focus is a 2px accent ring.
- **Side column:** rows 36px, 16px inside; the current page has a 2px accent bar on the left, bold ink text; the
  others are gray 70 and turn ink on hover, with the hover gray; pressed gray 20; focus a 2px accent ring inside the
  row. The whole row is the target.
- **Menus:** items 40px (48px on phones) with an optional icon and shortcut; mouse highlight is the hover gray;
  keyboard highlight is the hover gray plus a 2px accent ring, so the two never look alike; danger items are crimson;
  a disabled item is gray with the not-allowed cursor (Paco Drive hides actions the account cannot perform instead).
  - **Width:** as wide as its longest item, from 160 to 288px; a longer text wraps onto more lines by default, so
    an action is read whole, on phones too. The icon and the shortcut stay beside its first line. A menu taller
    than the room on screen scrolls inside its border.
  - **Place:** under the button that opens it, aligned to its right edge; above it when there is no room below. The
    button stays pressed while the menu is open.
  - **Opening:** fades in over 240ms without moving; with reduced motion it appears at once.
  - **Item:** an optional 16px icon on the left, the text, an optional shortcut on the right in `text-secondary`. A
    danger item (`kind="danger"`) under the pointer or the keyboard fills crimson with white text, as in Carbon;
    the keyboard ring stays the accent, as in Carbon.
  - **Separator:** a 1px gray 20 line (`border-subtle-01`) between two groups of items.
  - **Phones:** the same menu, with 48px items.
  - **Behaviour:** a click, Enter, Space or Down on the button opens it; the arrows move, Enter or a click runs the
    item's action and closes the menu; Esc or a click outside closes it; typing a letter jumps to the matching item.
    The caller passes the button and the items, each with its own action.
- **Tables:** header 48px, 600 weight, ink rule under it. Only the sorted column shows its arrow (up ascending, down
  descending); another sortable column shows a faint arrow while pointed at; a click sorts, a second click reverses.
  Rows 48px: hover gray, selected highlight, keyboard focus a 2px accent ring around the whole row.
  - **Behaviour:** `Table` takes its columns as data (`columns`: `id`, `label`, `isRowName` for one of them,
    `importance`, `isActions`, `isSortable`, `align`, `isNumeric` in Plex Mono at the end, `width`, `isTruncated`, cut
    by default) and the app's own objects as rows (`rows`, in the order the app sorts them), asking for each one's id
    (`getRowId`) and what it shows in a column (`renderCell`). `sort` and `onSortChange`; `selectionMode` `"none"`,
    `"single"` (a round checkbox on each row) or `"multiple"` (a checkbox on each row and one for all), held by the
    caller or by the table; ids of rows no longer shown stay chosen, as they are the app's to drop; `isRowDisabled`.
    The first column names the rows when no column says so. A row opens with `getRowHref`, or else with
    `onRowAction`. Column ids may be typed (`TableColumn<"name" | "size">`). A button in a cell is
    small (32px), so it fits the row; its hover is gray 30 on a row already gray.
  - **Details:** `renderDetail` puts what the app gives under a row, across every column: any content, such as a
    message, tags or a progress bar. A detail is part of its row: no checkbox, not chosen, opened or hovered, no
    padding and no rule between it and its row; it takes only the room of what it holds. The library knows nothing
    of what a detail means.
  - **Narrow:** nothing is lost, and the API names no screen. Below md the header becomes a bar in the header's
    own look (48px, the accent layer gray, the ink rule): the checkbox that chooses all, with several rows to choose;
    with sortable columns, the column sorted by with a chevron, which opens a menu of every sortable column, and the
    arrow, which reverses the order (`sortLabel` and `reverseSortLabel` are its texts). Rows become two lines of
    64px from what each column is: its `importance` puts "primary" values on the first line, "secondary" ones on
    the gray second line (each line's values joined by " · "), and leaves "optional" columns out; the column with
    `isActions`, one per table, sits at the end over both lines. By default the column that names the row
    (`isRowName`) is primary and the others secondary.
  - **Colours:** the hover gray only on rows not chosen; a chosen row keeps its highlight under the pointer. No row
    has a ring but the keyboard's.
- **Page header:** the crumbs (14px links in the accent's link colour, gray "/" between them, the page itself last
  in ink), the title, a gray line about the page, and the actions on the right, level with the bottom of the text,
  8px apart. On phones the crumbs give way to one link back to the place above ("‹ Family photos") and the actions
  to a compact version, such as a single "+" that opens them as a menu.
  - **Behaviour:** `PageHeader` with `.Crumbs` (`parents`, the places above as links, and `current`, the page),
    `.Title`, `.Meta` and `.Actions` (the buttons, and a `compact` version for phones); the app gives the links and
    the actions.
- **Folder tiles:** a compact gray tile (64px, two-row grid) with icon, name, counts ("3 folders · 1204 files") and an
  arrow. The large variant is 144px, its large icon on top. Hover: `layer-hover-01` (#e8e8e8), the arrow turning
  to the accent; pressed: gray 20; focus: a 2px accent ring. A tile receiving a drop gets the highlight fill and
  the accent ring, its name in bold. An upload into a folder shows a 3px progress bar along its bottom edge.
  - **Behaviour:** the library's `LinkTile`, a link with an icon, a label, a description, `size` `"compact"` or
    `"large"`, `isHighlighted`, `progress` and the drag events; the app decides when a tile is highlighted (while
    something is dragged over it) and what the progress is.
- **File list:** 48px rows (40px compact) with checkbox, type icon, name, modified and size (Mono), and a ⋯ menu.
  Folders come first. Selected rows use the highlight colour. An uploading row shows its bar under the name and the
  percentage in the size column.
- **File grid:** square thumbnails (or type icons) with name and size below. Selected cells show an accent ring and a
  filled check.
- **Progress bar:** a bar filled in the accent over its gray track (`progress-track`), from 0 to 100; on a dark
  surface white over #3d3d3d. 4px (`size` `"sm"`, the default) or 8px (`"md"`). Above it, when given, a label on the
  left (label-01, secondary) and the value on the right (Plex Mono, such as "34%"), 8px above the bar. Indeterminate,
  a quarter of the track sweeps across in 1.4s; with reduced motion the track is filled and still. It fills the width
  it is given: a table's detail row, a toast, a tile. `ProgressBar` with `value` or `isIndeterminate`, `label`,
  `valueText`, `size`.
- **Transfer line and band:** a 4px line filled with the total progress. A red tick at its end means a failure and a
  yellow fill means paused. On hover it unrolls to 28px. Opening it shows the band: a summary card (big percentage and
  facts) and white transfer cards, each 104px with the same structure, failures in the error colours. The band shows
  3/5/3 rows (desktop/tablet/phone), then "Show all" or "Show less".
- **Selection bar:** replaces the filter bar while items are selected. It uses the accent fill, shows the count and the
  allowed actions (Download as ZIP, Move, Move to trash, Share link for one item) and has Cancel.
- **Filter bar and panel:** the Filter button, chips for active filters and a panel with Name contains (this folder
  only), Type, Modified, Uploaded and Size. Date and size fields appear only for Custom.
- **Dialogs:** title with its context, content, and buttons along the bottom edge, the main one on the right.
  - **Sizes:** S 480px (confirmations), M 600px (forms, pickers), L 800px (richer content); M is the library default;
    Paco Drive uses S for confirmations and M for the rest. On phones every size is full width, as tall as its content.
  - **Long content:** only the content scrolls; the title and the buttons stay in place.
  - **Opening:** fades in and rises 16px in 240ms with the standard curve; with reduced motion it appears at once.
  - **Closing:** Esc, the × and a click on the scrim close without changes, unless the dialog is pending or must be
    answered (`isDismissable={false}`).
  - **Context:** an optional line in label-01, gray, above the title, naming what the dialog acts on.
  - **Look:** white, not gray 10 as in Carbon, so the gray fields keep their look; the dialog shadow over a scrim of
    ink at 50% (`overlay`).
  - **Header:** context and title 16px from the top and the left; the × in the corner is a 48px ghost icon-only
    button whose tooltip text the caller passes.
  - **Content:** 16px under the title, 16px on the left and the right, 48px under it before the buttons.
  - **Buttons:** 48px tall along the bottom edge, sharing its width equally, the main one on the right.
  - **Focus:** on opening, on the first field; in a danger dialog on the secondary button, so Enter never confirms by
    mistake.
  - **Waiting:** while the main button waits (its spinner blocks it), the dialog is pending (`isPending`): its other
    buttons are disabled, it cannot be dismissed and it ignores a second submit, such as Enter pressed twice.
  - **Behaviour:** the caller opens and closes it and composes it from three parts: the header (title, optional
    context, the ×'s tooltip text), the body and the actions (the library's own buttons, laid along the bottom edge).
    With `onSubmit` the dialog is a form itself, so Enter in a field submits it, without reloading the page;
    `isDismissable={false}` turns Esc, the scrim and the × off together (`size` is `"sm"`, `"md"` or `"lg"`).
- **Toasts:** dark (#131313, the shell's gray), 400px wide, 16px from the bottom right corner; on phones full width with 16px on each
  side. They say what happened in one sentence and list only what needs attention.
  - **Content:** 16px inside, its parts 8px apart: the title in 600 with the × at its right; optionally a value
    between them (a percentage, in Plex Mono), a 4px progress bar (white on #3d3d3d), a detail line in #c9c9c9 at
    12px, a list of only what needs attention, and actions as white links underlined 3px below the text.
  - **Kind:** a 3px bar on the left, the dark theme's support colours: red (#fa4d56) for errors, yellow (#f1c21b) for
    warnings, green (#42be65) for successes, none for information. No icon. They are not our light ones (#d11b41…):
    those are tuned for white and turn dull on the dark gray.
  - **Stays or leaves:** by default errors and warnings stay until closed and the others leave by themselves; a prop
    changes it per toast.
  - **Duration:** a leaving toast goes after 8 seconds by default; a prop sets the seconds.
  - **Several at once:** up to three stacked, the newest nearest the corner; past three the oldest fold into one
    "+N more" line that shows them all; they fold again when a new toast comes. The line sits above the toasts, on
    #3d3d3d in 12px type.
  - **Behaviour:** the app creates one queue and shows the region once, with the ×'s tooltip text and the "+N more"
    text. Showing a toast returns its id; the app can update a shown toast (the progress of a ZIP) or close it. The
    × closes it at once. Hovering or focusing the toasts pauses their time.
- **Notifications:** inline, full width of their area, with a coloured left bar and tinted background per status.
  Actions are links right after the text. The × is optional by prop: a notification that must stay while its state
  lasts, such as "Storage unreachable", has none.
  - **Content:** the icon of its kind (warning for errors and warnings, info for information, check for successes)
    in the status colour, except the warning icon, in the text colour because yellow does not read on the tint; the
    title in 600, then the text on the same line, then the actions.
  - **Behaviour:** the app shows and hides it; the × appears only when the app gives it an `onClose`, with the ×'s
    tooltip text. `kind` is `"error"`, `"warning"`, `"success"` or `"info"`, and it is required.
- **Save bar:** settings pages save on request, not on every key press. When something changes, a bar appears at
  the bottom with Discard and Save changes side by side (phones too). Four states: "Unsaved changes: …";
  "Saving…" (Save pending with its spinner, Discard disabled); "✓ Changes saved" on the success tint, after which
  the bar leaves in 2.5 seconds; "Not saved: <reason>" on the error tint, with Save still available. Leaving the page
  with unsaved changes asks "Discard your changes?".
  - **Place:** the last thing in the page, held at the bottom of the screen while the page scrolls, so the page keeps
    room for it; edge to edge on phones and tablets, as wide as the content from lg so the side column stays clear;
    a gray line above it, a check before "Changes saved". On phones the message above and Discard and Save changes
    under it, halves of the width.
  - **Behaviour:** the library's `SaveBar` with `status` `"unsaved"`, `"saving"`, `"saved"` or `"error"` and the
    app's texts; 2.5 seconds after `"saved"` it calls `onSavedDone` and the app hides it. Asking before the page is
    left is the app's.
- **Settings rows:** what the setting is on the left (its name in 600, 16/22, and a gray line on what it does), its
  controls on the right, one under the other; a narrower text on tablets, the text above the controls on phones.
  24px above and below, a gray line between two rows. The library's `SettingsRow` with `.Text` and `.Controls`.
- **Empty states:** one 32px icon in gray, a title (heading-03, 20/28), a line on what to do and one action, flush
  left, 80px under what is above. No illustration. The library's `EmptyState`.
- **Status pages:** a page that is only a status (not found, an error, the server out of reach): a 48px icon (32px on
  phones), a title (heading-05, 32/40; heading-04, 28/36, on phones), the reason and what to do, a code in Plex Mono
  when there is one, and the way out; flush left, 80px under the top of the content. The library's `StatusPage`,
  inside the frame's content; for the server out of reach, a frame with the header alone.
- **Account menu:** avatar, name, username, space used, then My account, Appearance, Language, Administration
  (admin only) and Sign out.
- **Preview:** full screen on #161616. A top bar carries name, details, position, Download, Share link, Details and
  Close. Previous and next sit on the sides. Images, video, audio, PDF and plain text play in the browser; other types
  get an explanation and a Download button.
- **Recipient pages** (download links): only the dark header with the name, plus what was shared. Password, sign-in
  and "link no longer works" pages are calm and say nothing about why a link stopped working.

## Do's and Don'ts

### Do:
- **Do** take every colour, size and space from a token. Code never holds a raw value that is not here.
- **Do** keep status colours fixed whatever the personal accent.
- **Do** show every size, percentage and code in IBM Plex Mono, formatted with `Intl` (1 GB = 2^30 bytes).
- **Do** keep uploads reachable from the transfer line on every screen and every device.
- **Do** design every feature at sm, md and lg. Rearrange, never remove.
- **Do** say in plain words what happened and how to fix it, in the user's language.

### Don't:
- **Don't** add side panels, right panels, a folder tree or an application shell.
- **Don't** add dark mode.
- **Don't** round corners beyond avatars, switches, tags and chips.
- **Don't** use shadows except on dialogs, toasts and the drag label; floating lists and panels get a border.
- **Don't** show numbers the API does not give (no folder sizes, no server disk figures, no per-type counts).
- **Don't** mention or reuse another company's brand in the product or its documents.
