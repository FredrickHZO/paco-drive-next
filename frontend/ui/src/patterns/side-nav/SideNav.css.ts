import { style } from "@vanilla-extract/css";
import { listReset } from "../../foundations/layout.css";
import { vars } from "../../foundations/theme.css";

/** As tall as the side column, so the footer sits at its bottom. */
export const root = style({
  display: "flex",
  flexDirection: "column",
  flexGrow: 1,
  gap: vars.space["06"],
});

export const list = style({
  ...listReset,
  display: "flex",
  flexDirection: "column",
});

export const footer = style({
  marginTop: "auto",
  paddingInline: vars.space["05"],
});
