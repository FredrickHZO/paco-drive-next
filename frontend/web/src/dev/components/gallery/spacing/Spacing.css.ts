import { style, styleVariants } from "@vanilla-extract/css";
import { vars } from "@paco/ui";

// shortcut: a hand-made row, until Inline arrives in plan step 16.
export const row = style({
  display: "flex",
  alignItems: "center",
  gap: vars.space["05"],
});

// One bar per step, as wide as the step.
export const bar = styleVariants(vars.space, (width) => ({
  width,
  height: vars.space["05"],
  background: vars.color.accent.interactive,
}));
