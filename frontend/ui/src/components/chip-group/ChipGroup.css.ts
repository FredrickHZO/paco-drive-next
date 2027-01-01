import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { colorFill } from "../../foundations/color.css";
import { colorTransition, disabledCursor } from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

// The ×'s circle under the pointer: a share of the chip's own text colour, so it is darker on light chips and lighter
// on Ink, and the × always stands out.
const HOVER_SHARE = "15%";
const PRESSED_SHARE = "30%";

export const root = style({
  display: "flex",
  flexDirection: "column",
});

/** Side by side, wrapping onto new lines. */
export const list = style({
  display: "flex",
  flexWrap: "wrap",
  gap: vars.space["03"],
});

/**
 * A 24px pill in its colour; only the × is a control. Focus on the chip itself (the arrows move between chips) is an
 * outline outside the pill.
 */
export const chip = recipe({
  base: {
    ...type.label01,
    display: "inline-flex",
    alignItems: "center",
    gap: vars.space["02"],
    height: vars.space["06"],
    maxWidth: "100%",
    paddingLeft: vars.space["03"],
    paddingRight: vars.space["02"],
    borderRadius: vars.radius.pill,
    outline: "none",
    selectors: {
      "&[data-focus-visible]": {
        outline: `${vars.border.focusWidth} solid ${vars.color.state.focus}`,
        outlineOffset: vars.border.width,
      },
      // Gray whatever its colour, like a disabled selectable chip.
      "&[data-disabled]": {
        backgroundColor: vars.color.layer01,
        boxShadow: "none",
        color: vars.color.state.disabledText,
      },
    },
  },
  variants: {
    color: colorFill,
  },
});

export const label = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

/** A 16px circle around the ×: hover, pressed, focus ring, disabled. */
export const remove = style({
  ...colorTransition,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flex: "none",
  width: vars.size.icon.sm,
  height: vars.size.icon.sm,
  padding: 0,
  border: 0,
  borderRadius: vars.radius.round,
  background: "transparent",
  color: "inherit",
  cursor: "pointer",
  selectors: {
    "&[data-hovered]": { background: `color-mix(in srgb, currentColor ${HOVER_SHARE}, transparent)` },
    "&[data-pressed]": { background: `color-mix(in srgb, currentColor ${PRESSED_SHARE}, transparent)` },
    "&[data-focus-visible]": {
      outline: `${vars.border.focusWidth} solid ${vars.color.state.focus}`,
      outlineOffset: 0,
    },
    "&[data-disabled]": {
      ...disabledCursor,
      background: "transparent",
    },
  },
});
