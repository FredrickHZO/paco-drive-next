import { vars } from "@paco/ui";
import { style } from "@vanilla-extract/css";

export const grid = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-end",
  gap: vars.space["06"],
});
