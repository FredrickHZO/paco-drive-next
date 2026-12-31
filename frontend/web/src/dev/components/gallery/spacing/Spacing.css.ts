import { styleVariants } from "@vanilla-extract/css";
import { vars } from "@paco/ui";

// One bar per step, as wide as the step.
export const bar = styleVariants(vars.space, (width) => ({
  width,
  height: vars.space["05"],
  background: vars.color.accent.interactive,
}));
