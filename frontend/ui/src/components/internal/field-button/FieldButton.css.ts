import { style } from "@vanilla-extract/css";
import { vars } from "../../../foundations/theme.css";

/** The icon buttons at the end of a field's box: the password eye, the − and + of a number field. */
export const root = style({
  display: "flex",
  padding: 0,
  border: 0,
  background: "transparent",
  color: vars.color.icon.primary,
  cursor: "pointer",
  selectors: {
    "&[data-disabled]": {
      color: vars.color.state.disabledText,
      cursor: "not-allowed",
    },
  },
});
