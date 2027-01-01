import { style } from "@vanilla-extract/css";
import { vars } from "@paco/ui";

export const search = style({
  width: "100%",
  maxWidth: vars.size.dialog.sm,
  height: vars.size.md,
  paddingInline: vars.space["05"],
  display: "flex",
  alignItems: "center",
  background: vars.color.shell.hover,
  color: vars.color.shell.secondary,
});

export const line = style({
  height: vars.size.progressTrack,
  background: `linear-gradient(to right, ${vars.color.accent.onShell} 42%, transparent 42%)`,
});
