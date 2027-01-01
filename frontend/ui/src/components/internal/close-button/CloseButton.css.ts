import { recipe } from "@vanilla-extract/recipes";
import { colorTransition, stateSelector } from "../../../foundations/interaction";
import { vars } from "../../../foundations/theme.css";

/** A 20px square around the 16px icon; the hover and the press fill it, the focus outlines it. */
export const root = recipe({
  base: {
    ...colorTransition,
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: vars.size.icon.md,
    height: vars.size.icon.md,
    padding: 0,
    border: 0,
    background: "transparent",
    cursor: "pointer",
    outline: "none",
  },
  variants: {
    surface: {
      light: {
        color: vars.color.icon.primary,
        selectors: {
          [stateSelector.hovered]: { background: vars.color.hoverVeil },
          [stateSelector.pressed]: { background: vars.color.pressedVeil },
          [stateSelector.focusVisible]: {
            outline: `${vars.border.focusWidth} solid ${vars.color.state.focus}`,
          },
        },
      },
      dark: {
        color: vars.color.toast.text,
        selectors: {
          [stateSelector.hovered]: { background: vars.color.toast.raised },
          [stateSelector.pressed]: { background: vars.color.toast.pressed },
          [stateSelector.focusVisible]: {
            outline: `${vars.border.focusWidth} solid ${vars.color.toast.text}`,
          },
        },
      },
    },
  },
});
