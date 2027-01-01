import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { colorTransition, stateSelector } from "../../../foundations/interaction";
import { vars } from "../../../foundations/theme.css";

/** Inline, so the links wrap like the words of the text around them. */
export const root = style({
  display: "inline",
});

/** The text's own size and colour, underlined; the focus is a 2px outline in the colour that reads on the surface. */
export const link = recipe({
  base: {
    ...colorTransition,
    padding: 0,
    border: 0,
    background: "transparent",
    font: "inherit",
    letterSpacing: "inherit",
    textDecoration: "underline",
    textUnderlineOffset: vars.size.underlineOffset,
    cursor: "pointer",
    outline: "none",
    selectors: {
      "&:not(:last-child)": {
        marginInlineEnd: vars.space["05"],
      },
    },
  },
  variants: {
    surface: {
      light: {
        color: vars.color.text.primary,
        selectors: {
          [stateSelector.focusVisible]: {
            outline: `${vars.border.focusWidth} solid ${vars.color.state.focus}`,
          },
        },
      },
      dark: {
        color: vars.color.toast.text,
        selectors: {
          [stateSelector.focusVisible]: {
            outline: `${vars.border.focusWidth} solid ${vars.color.toast.text}`,
          },
        },
      },
    },
  },
});
