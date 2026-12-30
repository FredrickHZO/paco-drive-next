import { style } from "@vanilla-extract/css";
import { vars } from "@paco/ui";

export const row = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-start",
  gap: vars.space["05"],
});

export const narrow = style({
  width: vars.space["12"],
});
