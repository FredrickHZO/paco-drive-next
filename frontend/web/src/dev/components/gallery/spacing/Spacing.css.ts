import { vars } from "@paco/ui";
import { styleVariants } from "@vanilla-extract/css";

// One bar per step, as wide as the step.
export const bar = styleVariants(vars.space, (width) => ({
  width,
  height: vars.space["05"],
  background: vars.color.accent.interactive,
}));
