# Frontend review checklist

Every frontend change is reviewed against this list: by me before handing it over, by the reviewer agents, then by
the owner. The rules come from `frontend-architecture.md` and `DESIGN.md`; this file says how to check them. Rules
that `npm run check` already enforces are marked **(auto)**: a reviewer only confirms that the check passed.

When a finding touches something `DESIGN.md` decides, `DESIGN.md` wins. The owner has the final word.

## 1. Correctness

- [ ] The component does what its name and props promise, for every value of every prop.
- [ ] React Aria Components provide the behaviour: focus, keyboard, Esc, outside press, labels, descriptions and
      errors are linked by React Aria, not by hand.
- [ ] Forms: fields use `validationBehavior="aria"`; errors come from the form and the server, never block submit.
- [ ] Server data is never copied into a store or `useState`; it lives in the query cache.
- [ ] State lives in its one home (URL, query cache, preferences store, core, component), as the architecture says.
- [ ] Edge cases: empty, very long text, missing optional props, disabled, error, loading, narrow screen.

## 2. Accessibility

- [ ] Every control has an accessible name; icons are `aria-hidden` and never the only label.
- [ ] Focus is visible on every interactive element, also in error and selected states.
- [ ] What is shown only visually (a unit, a colour, a selection) is also announced.
- [ ] Choices among options use radio or toggle semantics, not plain buttons that change colour.
- [ ] Touch targets are at least 44 × 44px on phones; nothing depends on hover.

## 3. Structure (mostly auto)

- [ ] **(auto)** Component folders: `Name.tsx`, optional `Name.props.ts`, `Name.enums.ts`, `Name.css.ts`,
      parts of a compound pattern.
- [ ] **(auto)** Pages in `pages/<name>/<Name>Page.tsx`; one component per file; no `function`; enums only in
      `.enums.ts`.
- [ ] Components grouped by page (`components/<page>/`), `shared/` only when two pages use it.
- [ ] Layers point downwards: `patterns` → `components` → `layout` → `foundations`; features never import each other;
      `shared/` imports no feature; `@paco/ui` knows nothing about Drive.
- [ ] The file is in the folder its job says, with a name that says what it is.

## 4. Styles

- [ ] **(auto)** No raw colours or px sizes outside the tokens.
- [ ] Every value comes from `vars`; values `DESIGN.md` fixes match it.
- [ ] **(auto)** Styles are imported as `* as styles`; exports are named after the parts they style (`root`, `label`…).
- [ ] Variants are recipes keyed by enums; class names are never concatenated by hand.
- [ ] States use React Aria's `data-*` attributes in `selectors`.
- [ ] Selector order and specificity: the state that must win (focus over error, disabled over hover) comes last or
      is more specific. Check the compiled CSS when in doubt.
- [ ] No inline `style` except a value computed at runtime.

## 5. Code style

- [ ] **(auto)** Arrow functions only.
- [ ] JSX: one prop per line when more than one; children on their own lines; a blank line between sibling blocks;
      `{cond &&` with the element on the next line and no parentheses.
- [ ] Constants grouped at the top of their block, then a blank line, then the logic; never interleaved.
- [ ] No clever one-liners; intermediate results named; `switch` over chains of `if` on one value.
- [ ] No magic numbers or strings; no duplication (one owner per rule).
- [ ] Comments say why, briefly; no comment that restates the code or is out of date.
- [ ] No dead code, no unused export, no abstraction with a single use that adds nothing.

## 6. The test of six months

- [ ] Someone who has never seen the file understands it in one read.
- [ ] Adding the next similar thing (a variant, a field, a page) means copying a pattern, not inventing one.
- [ ] Nothing here would surprise someone who read `frontend-architecture.md`.

## How findings are reported

One table, most severe first: what was found (file:line), the impact for a person using the app or for whoever
maintains the code, which rule it breaks (section of this list, of `frontend-architecture.md` or of `DESIGN.md`),
the severity (Critical, Important, Minor) and the proposed fix. Nothing is fixed before the owner approves.
