import { keyframes, style } from "@vanilla-extract/css";
import { vars } from "../../../foundations/theme.css";
import { type } from "../../../foundations/type.css";

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

/** Takes no room of its own: the control inside sets the size. */
export const trigger = style({
  display: "inline-flex",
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
