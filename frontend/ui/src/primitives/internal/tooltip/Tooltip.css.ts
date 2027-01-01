import { keyframes, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { vars } from "../../../foundations/theme.css";
import { type } from "../../../foundations/type.css";

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

/** Takes no room of its own: the control inside sets the size; filling, the room around sets it. */
export const trigger = recipe({
  base: {
    display: "inline-flex",
  },
  variants: {
    isFilling: {
      true: {
        display: "block",
        minWidth: 0,
        maxWidth: "100%",
      },
      false: {},
    },
  },
});

export const root = style({
  ...type.label01,
  paddingBlock: vars.space["02"],
  paddingInline: vars.space["03"],
  background: vars.color.tooltip.background,
  color: vars.color.tooltip.text,
  selectors: {
    "&[data-entering]": {
      animation: `${fadeIn} ${vars.motion.fast} ${vars.motion.easing}`,
    },
  },
});
