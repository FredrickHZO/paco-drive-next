import { style } from "@vanilla-extract/css";
import { vars } from "@paco/ui";

export const grid = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-end",
  gap: vars.space["06"],
});
