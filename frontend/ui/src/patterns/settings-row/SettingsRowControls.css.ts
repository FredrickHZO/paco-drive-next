import { style } from "@vanilla-extract/css";
import { vars } from "../../foundations/theme.css";

export const root = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: vars.space["05"],
  minWidth: 0,
});
