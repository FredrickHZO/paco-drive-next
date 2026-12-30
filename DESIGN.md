---
name: Paco Drive
description: The household's files, at home. A formal, quiet drive for a family's own server.
colors:
  background: "#ffffff"
  layer-01: "#f3f3f3"
  layer-02: "#ffffff"
  layer-accent-01: "#e1e1e1"
  field-01: "#f3f3f3"
  border-subtle-01: "#e1e1e1"
  border-strong-01: "#909090"
  text-primary: "#131313"
  text-secondary: "#575757"
  text-helper: "#575757"
  text-placeholder: "#acacac"
  text-on-color: "#ffffff"
  text-error: "#d11b41"
  icon-primary: "#131313"
  icon-secondary: "#575757"
  shell: "#131313"
  text-on-shell: "#f3f3f3"
  shell-secondary: "#c9c9c9"
  shell-hover: "#3d3d3d"
  evergreen: "#004a30"
  evergreen-hover: "#003823"
  evergreen-link: "#237a57"
  evergreen-highlight: "#dff7ea"
  button-secondary: "#3d3d3d"
  support-error: "#d11b41"
  support-success: "#028b36"
  support-warning: "#f6d732"
  support-info: "#00809a"
  notification-error-bg: "#ffefef"
  notification-success-bg: "#e2fbe5"
  notification-warning-bg: "#fbf4d4"
  notification-info-bg: "#e2f8ff"
  progress-track: "#e1e1e1"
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
  text-field:
    backgroundColor: "{colors.field-01}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-compact-01}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "48px"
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

| Accent | Interactive | Link | Highlight |
|---|---|---|---|
| Evergreen (default) | #004a30 | #237a57 | #dff7ea |
| Persimmon | #b45300 | #893e00 | #fff0e8 |
| Rust | #b2532b | #8d3913 | #fff0ea |
| Plum | #9356a6 | #733c83 | #fbeeff |
| Petrol | #1c7f9b | #006178 | #e3f7ff |
| Moss | #6d7c18 | #525e00 | #f1f7e0 |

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
- **Display** (heading-07, 300, 54/64): sign in, wide empty states.
- **Page title** (heading-06, 300, 42/50): the open folder, Transfers, Trash, Links.
- **Large title** (heading-05, 400, 32/40): status pages on wide screens.
- **Section** (heading-03, 400, 20/28): "Folders", "Files", dialog titles.
- **Compact headings** (600, 16/22 and 14/18): file names in cards, notification titles.
- **Body** (body-01 14/20, body-compact-01 14/18, body-02 16/24): text, table cells, menus, buttons.
- **Label** (label-01, 12/16, 0.32px): field labels, metadata, helper text.
- **Numbers** (code-02, Plex Mono 14/20): every size, percentage and code.

Sizes are binary (1 GB = 2^30 bytes) and every date, number and size is formatted with `Intl` in the chosen language.

## Layout

- **Grid:** 16 columns, 2x grid. Spacing comes only from the spacing scale (2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96).
- **Frame:** dark header (48px) and a 4px transfer line under it. Below them, a plain page list in the left column
  (My drive, Transfers with live percentage and red dot, Links, Trash, then the space used at the bottom), and the
  content. There is no folder tree and no right panel.
- **Breakpoints:** sm 320–671 (phones), md 672–1055 (tablets), lg 1056–1311, xlg 1312–1583, max 1584+.
- **Phone (sm):** menu button, the "Paco Drive" wordmark without the symbol, search and avatar. A back link to the
  parent folder replaces the breadcrumb. A single "+" opens Upload files, Upload a folder and New folder. File rows
  are 64px on two lines. Logical blocks are 48px apart. Dialogs and menus rise from the bottom edge. The account menu
  and the open transfers open inside the page and push the content down.
- **Tablet (md):** the desktop composition with fewer columns. The transfers band keeps its summary on the left
  (220px) and one column of cards.
- **Vertical alignment:** the first navigation indicator lines up with the cap line of the content's first text.
- **Touch:** targets at least 44 × 44px, and nothing depends on hover.

## Elevation & Depth

The interface is flat and uses tonal layers: white page, #f3f3f3 layer, #e1e1e1 accent layer. Only things that float
above the page cast a shadow.

**Shadow Vocabulary:**
- `0 2px 6px rgba(0,0,0,.3)`: menus (account, row), dialogs, toasts, drag label. Nothing else.

**The Flat Band Rule.** Content that opens inside the page (the transfers band, the phone account menu, filter panels)
casts no shadow. It is a light gray band with white blocks, and it pushes the content down.

## Shapes

Square corners (0px) everywhere: buttons, fields, tiles, cards, dialogs, menus. The only round shapes are the avatar
(circle), toggles (12px), tags (12px pill) and the video scrubber knob. Borders are 1px. Selection and focus use a 2px
inset ring in the accent.

## Components

- **Buttons:** 48px (lg), 40px (md) and 32px (sm), label left and icon right, square. Kinds are primary (accent),
  secondary (#3d3d3d), tertiary (outlined accent), ghost (text) and danger (crimson). Disabled buttons use gray, and
  focus is a 2px inset ring. In dialogs, buttons fill the bottom edge with the main one on the right.
- **Fields:** gray fill with a 1px bottom rule. The label sits above (12px) and the helper or error below.
  An error shows a 2px crimson ring, a warning icon and a message saying how to fix it.
- **Folder tiles:** a compact gray tile (64px, two-row grid) with icon, name, counts ("3 folders · 1204 files") and an
  arrow. The large variant is 144px. Hover darkens the tile. A tile receiving a drop gets the highlight fill and the
  accent ring. An upload into a folder shows a 3px progress bar along its bottom edge.
- **File list:** 48px rows (40px compact) with checkbox, type icon, name, modified and size (Mono), and a ⋯ menu.
  Folders come first. Selected rows use the highlight colour. An uploading row shows its bar under the name and the
  percentage in the size column.
- **File grid:** square thumbnails (or type icons) with name and size below. Selected cells show an accent ring and a
  filled check.
- **Transfer line and band:** a 4px line filled with the total progress. A red tick at its end means a failure and a
  yellow fill means paused. On hover it unrolls to 28px. Opening it shows the band: a summary card (big percentage and
  facts) and white transfer cards, each 104px with the same structure, failures in the error colours. The band shows
  3/5/3 rows (desktop/tablet/phone), then "Show all" or "Show less".
- **Selection bar:** replaces the filter bar while items are selected. It uses the accent fill, shows the count and the
  allowed actions (Download as ZIP, Move, Move to trash, Share link for one item) and has Cancel.
- **Filter bar and panel:** the Filter button, chips for active filters and a panel with Name contains (this folder
  only), Type, Modified, Uploaded and Size. Date and size fields appear only for Custom.
- **Dialogs:** title with its context, content, and buttons along the bottom edge. Esc and × close without changes.
- **Toasts:** dark (#161616), bottom right. They say what happened in one sentence and list only what needs
  attention. With problems they stay until closed; without problems they leave after eight seconds.
- **Notifications:** inline, with a coloured left bar and tinted background per status.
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
- **Don't** round corners beyond avatars, toggles and tags.
- **Don't** use shadows except on floating menus, dialogs, toasts and the drag label.
- **Don't** show numbers the API does not give (no folder sizes, no server disk figures, no per-type counts).
- **Don't** mention or reuse another company's brand in the product or its documents.
