import { style } from "@vanilla-extract/css";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

/** The only part that scrolls; 16px on the sides, 48px under it before the buttons. */
export const root = style({
  ...type.body01,
  flex: 1,
  minHeight: 0,
  overflowY: "auto",
  paddingTop: vars.space["05"],
  paddingInline: vars.space["05"],
  paddingBottom: vars.space["09"],
  color: vars.color.text.primary,
});
