import { style } from "@vanilla-extract/css";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

/** The name, and 4px under it what it does, in gray. */
export const root = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.space["02"],
  minWidth: 0,
});

export const description = style({
  ...type.body01,
  color: vars.color.text.secondary,
});
