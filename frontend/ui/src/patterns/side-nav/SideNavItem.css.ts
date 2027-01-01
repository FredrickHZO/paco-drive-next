import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { colorTransition, insetOutline, stateSelector } from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type, weight } from "../../foundations/type.css";

export const item = style({
  display: "flex",
});

/**
 * A 36px row, 16px inside: gray 70 turning ink with the hover gray, pressed gray 20, a 2px accent ring inside it for
 * the keyboard. The current page has the 2px accent bar on the left, in bold ink.
 */
export const link = recipe({
  base: {
    ...type.bodyCompact01,
    ...colorTransition,
    display: "flex",
    alignItems: "center",
    gap: vars.space["03"],
    flexGrow: 1,
    minWidth: 0,
    height: vars.size.navRow,
    paddingInline: vars.space["05"],
    color: vars.color.text.secondary,
    textDecoration: "none",
    cursor: "pointer",
    outline: "none",
    selectors: {
      [stateSelector.hovered]: {
        background: vars.color.state.hover,
        color: vars.color.text.primary,
      },
      // Ink while held too: a finger gives no hover first.
      [stateSelector.pressed]: {
        background: vars.color.state.pressed,
        color: vars.color.text.primary,
      },
      [stateSelector.focusVisible]: insetOutline(vars.color.state.focus),
    },
  },
  variants: {
    isCurrent: {
      true: {
        boxShadow: `inset ${vars.border.markWidth} 0 0 ${vars.color.accent.interactive}`,
        color: vars.color.text.primary,
        fontWeight: weight.semibold,
      },
      false: {},
    },
  },
});

/** The name gives way first: a long one ends with an ellipsis. */
export const label = style({
  flexGrow: 1,
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

/** A figure, so in Plex Mono, as every figure a person compares. */
export const detail = style({
  flexShrink: 0,
  fontFamily: vars.font.mono,
});

export const alert = style({
  flexShrink: 0,
  width: vars.size.dot,
  height: vars.size.dot,
  borderRadius: vars.radius.round,
  background: vars.color.support.error,
});
