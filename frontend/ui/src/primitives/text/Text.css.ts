import { recipe } from "@vanilla-extract/recipes";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

export const root = recipe({
  base: {
    // A long name with no spaces breaks too, instead of running past a phone's screen.
    overflowWrap: "anywhere",
    // In a row it may shrink, so a cut text ends in its ellipsis instead of running past the row.
    minWidth: 0,
  },
  variants: {
    size: {
      body: type.body01,
      "body-compact": type.bodyCompact01,
      "body-large": type.body02,
      label: type.label01,
      number: type.code02,
    },
    tone: {
      primary: { color: vars.color.text.primary },
      secondary: { color: vars.color.text.secondary },
      helper: { color: vars.color.text.helper },
      error: { color: vars.color.text.error },
      disabled: { color: vars.color.state.disabledText },
    },
    // Only the light inks change with it, in the compound variants below.
    surface: {
      light: {},
      dark: {},
    },
  },
  // On a dark bar the light inks turn to the shell's: gray 10, and gray 30 for what matters less.
  compoundVariants: [
    {
      variants: { surface: "dark", tone: "primary" },
      style: { color: vars.color.shell.text },
    },
    {
      variants: { surface: "dark", tone: "secondary" },
      style: { color: vars.color.shell.secondary },
    },
    {
      variants: { surface: "dark", tone: "helper" },
      style: { color: vars.color.shell.secondary },
    },
  ],
});
