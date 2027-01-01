import { style } from "@vanilla-extract/css";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

/** The × in the very corner. */
export const root = style({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: vars.space["05"],
});

/** Context and title 16px from the top and the left. */
export const titles = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.space["02"],
  minWidth: 0,
  paddingTop: vars.space["05"],
  paddingLeft: vars.space["05"],
});

export const context = style({
  ...type.label01,
  color: vars.color.text.secondary,
});
