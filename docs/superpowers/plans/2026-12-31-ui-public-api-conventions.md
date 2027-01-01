# `@paco/ui` public API conventions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan step by step. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bring every exported component of `@paco/ui` to the public API conventions decided on 2026-12-31, so the
library is pleasant to use before it grows: string unions instead of enums, one field contract, typed choices that
return the caller's objects, text that interpolates, refs, `data-*`, one `Stack` for rows and columns, and the bugs
the friction review found.

**Architecture:** No new layer and no new dependency. Shared public types live in `ui/src/foundations/` next to the
tokens; each component keeps its folder and recipe. Every step leaves the workspace compiling: a renamed type is
renamed in every file that uses it, the gallery included, in the same step.

**Tech Stack:** as in the first-slice plan (React 19, React Aria Components, vanilla-extract, TypeScript strict).

**Spec (binding):** `docs/implementation/frontend-architecture.md`, section "`@paco/ui`: public API conventions"
(the rules; each step names the ones it applies), then `DESIGN.md` for anything visual. The friction reports that led
to the rules were summarised to the owner in the session of 2026-12-31.

Paths below are relative to `frontend/`.

## Global Constraints

- No test files: the owner has not asked for tests. Verification is `npm run check`, `npm run build` and the gallery
  driven in a browser (Chrome, or headless Edge through the scratchpad driver when Chrome is not connected) at 1440,
  834 and 390px.
- At most 10 files per review: a step with more reviewed files gets two reviewers, split by folder. The gallery
  (`web/src/dev/`) is updated in every step but never reviewed.
- No accessibility findings or props: that pass comes after the whole product.
- Nothing in `ui/src` names Paco Drive or its concepts.
- Explicit lists, never loops to avoid typing; arrow functions; one JSX prop per line; props in their own file;
  constants first; no magic numbers; `import * as styles from "./X.css"`.
- `DESIGN.md` lines that name a prop or an option (`marking`, `chips`, `display`, `isDanger`…) are updated in the
  step that renames it.

## How every step runs

As in the first-slice plan: implement, check and build, browser, reviewer table to the owner, approved fixes, the
owner's review, commit of the step's files only, push. The next step starts after that.

## Calls made in this plan (the owner can overrule them while reading)

- **The gap scale as numbers:** `gap={6}` for the 24px step, the token key without its leading zero, rather than
  `gap="06"`. A number reads as a step on a scale; the string would carry a zero nobody types.
- **Icon names as a string union** of the 45 names (`icon="more"`), the same rule as every other variant.
- **`LabelText` is `string | number | (string | number)[]`:** exactly what JSX produces for `Invite {n}`. The library
  joins it to read the plain text.
- **`data-*` attributes are typed** as `` { [key: `data-${string}`]: string | undefined } ``, one exported type every
  component's props extend.

## Steps

| Step | Files | What | Verified by |
|---|---|---|---|
| 1 | `ui/src/components/text-field/TextField.tsx`, `checkbox/Checkbox.tsx`, `checkbox-group/CheckboxGroup.tsx`, `ui/src/components/internal/field-messages/FieldMessages.tsx`, `ui/src/patterns/dialog/Dialog.tsx`, `docs/implementation/frontend-architecture.md` | **The bugs.** TextField, Checkbox and CheckboxGroup validate like the other fields (`validationBehavior="aria"`), so a required or invalid field no longer blocks a submit in silence; every control that gains validation later (step 8) gets the same line. The architecture doc's older lines are aligned with the conventions. Error lines keyed by position, so two equal messages raise no warning. The Dialog comment says that only the secondary button is disabled while the main one waits (`isPending` already blocks it), and that a form's state held outside the dialog needs a `key` to start fresh | gallery: a required text field in a dialog form, submitted empty, shows its error; check, build |
| 2 | `ui/src/foundations/` (`color.ts` and `color.css.ts` replacing `colour.enums.ts` and `colour.css.ts`; `space.ts` replacing `space.enums.ts`; `accent.ts` replacing `accent.enums.ts` and `accents.ts`; new `props.ts`), `ui/src/foundations/theme.css.ts`, the files that import them (`Tag`, `Chip`, `ChipGroup`, `Stack`, `SwatchPicker` where it uses accents), `ui/src/index.ts`, `../check-structure.mjs` | **Shared public types and names.** `Color`, `Space`, `Accent` as string or number unions; `colorStyle` and `colorFill` (the fills, also used as recipe variants); `ACCENT_ATTRIBUTE` and one swatch colour per accent public, the palettes private; `LabelText`, its plain-text reader, and `DataAttributes` in `props.ts`. The structure check fails when a type used by an exported prop is not exported. Importers change only their imports and the renamed prop (`colour` → `color`) | gallery unchanged in every section; check fails on a deliberately unexported prop type, then passes |
| 3 | `ui/src/primitives/` (Text, Heading, Icon, Spinner, Tag: props, tsx, and the enums files removed) | **Primitives.** Text: `tone`, `ReactNode` children, `isTruncated`. Heading: `level={2}`, `size` union, `ReactNode`. Icon: `name` and `size` unions. Tag: `color`, `LabelText`. All: named `interface` props, `ref`, `data-*` | gallery type section and tags unchanged; `{n}` interpolation compiles in the gallery |
| 4 | `ui/src/layout/stack/` (Stack and the new StackItem: tsx, props, css), `ui/src/primitives/text/Text.tsx`, `ui/src/index.ts`, `../scripts/check-structure.mjs`, `DESIGN.md`, `docs/implementation/frontend-architecture.md` | **Stack in a row or a column:** `direction`, `align`, `justify`, `isWrapping` (a mode, so `is*`), `gap={n}` from the scale, `as` (a box, a landmark, a list or a list item), `ref`, `data-*`; `Stack.Item` for a child that takes the room left (`isGrowing`) or is an `li`. Stack, Stack.Item and Text render with `createElement`, so one ref fits every element they can be. Compound parts are allowed in layout folders too. Replaces the planned `inline` layout of the first-slice plan | gallery: a row with gap 8, wrapping at 390px, aligned and justified; a growing field beside a button; a real `ul` list |
| 5 | `ui/src/components/button/`, `chip/`, `chip-group/` (tsx, props, css; `Button.enums.ts` removed) | **Buttons and chips.** All: named `interface` props where they can be, `ref`, `data-*`. Button: `kind` and `size` unions, `LabelText`. Chip: `color`, `LabelText`. ChipGroup becomes a field: generic over the caller's objects, `value` and `onChange`, colour and disabled read from each object | gallery buttons and chips unchanged; removing a chip hands back the remaining objects, typed |
| 6 | `ui/src/foundations/props.ts` (`FieldProps`, `isInError`), `ui/src/components/internal/field-frame/`, `field-label/`, `field-messages/`, `select-frame/` (props, tsx), `ui/src/components/text-field/` (`TextField.enums.ts` removed), `number-field/`, `select/`, `multiselect/`, `checkbox-group/` (props, tsx), the four controls that passed `marking="none"`, `ui/src/index.ts`, `DESIGN.md`, `docs/implementation/frontend-architecture.md` | **The field contract.** `FieldProps` (label, helpText, errors, isRequired, hasAsterisk, optionalText, isDisabled, name, onBlur, onFocus). Errors alone make a field invalid; `isRequired` shows the asterisk unless `hasAsterisk={false}`; `hasAsterisk` and `optionalText` say how the product marks its fields, so a field whose requirement changes shows the right mark. `FieldProps` and the fields' props are interfaces. TextField: `type` union, text empty is `""`, `hasPasswordToggle`, `ref` and `data-*` on the input. NumberField: `hasSteppers`, empty `null`, `ref` and `data-*` on the input. Select, Multiselect and CheckboxGroup take the same contract now, since they share the label: their options and refs come in steps 7 and 8 | gallery text and number fields: errors, required and optional labels, blur reported; a field made required by a checkbox switches from "(optional)" to the asterisk |
| 7 | `ui/src/components/internal/list-box/`, `select-frame/`, `selection-tags/`, `ui/src/components/select/`, `multiselect/` | **Choices that return objects.** `SelectOption` (value, label, isDisabled) exported; Select and Multiselect generic over the caller's options, recognised by `value`; `display` union; `ref` and `data-*` (the field contract came in step 6) | gallery selects: an option object with extra fields comes back whole and typed; a rebuilt object with the same value is still shown as chosen |
| 8 | `ui/src/components/checkbox/`, `checkbox-group/`, `switch/`, `segmented-control/`, `swatch-picker/`, `ui/src/components/internal/segment/` | **The other controls.** All: `FieldProps`, `ref`, `data-*`, named `interface` props, `validationBehavior="aria"`. Checkbox: `ReactNode` label, errors. CheckboxGroup: `options` of the caller's objects, returns them. Switch, SegmentedControl and SwatchPicker: `FieldProps`; SegmentedControl and SwatchPicker generic over their options | gallery sections unchanged, plus an error on each control |
| 9 | `ui/src/patterns/dialog/` (all parts; `Dialog.enums.ts` removed), `ui/src/patterns/menu/` (all parts) | **Patterns.** Dialog: `size` union, `isDismissable` (Esc, scrim and × together), `onSubmit` that makes the form around body and actions (the `> form` rule goes). Menu.Item: `kind="danger"`, `LabelText`. `data-*` and named `interface` props on every part; the Menu comment names the library's button as the trigger; the `index.ts` exports checked against "one way to reach each thing" | gallery dialogs and menus: a dialog that cannot be dismissed while waiting; Enter submits a dialog form with no `<form>` written by the caller |
| 10 | `DESIGN.md`, `docs/superpowers/plans/2026-12-30-frontend-first-slice.md` | **Close.** Every prop name in `DESIGN.md` matches the code; a last pass over every component checks the rules no step owns alone (no `className` or `style` taken from outside, each default stated in its props comment); the first-slice plan's step 16 keeps only the grid, and its later steps use the new names. Then one fresh agent, with no context and the same isolation as the friction review, builds a small screen again and reports what friction is left | the agent's report to the owner |

## Review Focus

- A caller who keeps a choice in state as a plain string (from a URL or a server) must still be able to show it as
  chosen: generic options are recognised by `value`, and the docs comment says how to pass it.
- `LabelText` arrays from JSX interpolation (`Invite {n}`) must read as one string for typeahead in a menu.
- `errors={[]}` must mean "valid", not "invalid with no message".
- A field's `ref` must reach the input itself (focus and form libraries), not a wrapper.
- Removing `isInvalid` must not leave a field red after its errors are cleared.
