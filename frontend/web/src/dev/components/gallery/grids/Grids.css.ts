import { style } from "@vanilla-extract/css";
import { vars } from "@paco/ui";

export const cell = style({
  padding: vars.space["03"],
  background: vars.color.layer01,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

export const accent = style({
  padding: vars.space["03"],
  background: vars.color.accent.highlight,
});
