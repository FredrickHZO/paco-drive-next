import { keyframes, style } from "@vanilla-extract/css";
import { vars } from "../../foundations/theme.css";

const fade = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

/**
 * A flat list: white, a real 1px border, no shadow. As wide as its longest item, within the menu's limits. React Aria
 * caps its height to the room on screen; the items scroll inside the border.
 */
export const root = style({
  minWidth: vars.size.menu.min,
  maxWidth: vars.size.menu.max,
  overflowY: "auto",
  background: vars.color.background,
  border: `${vars.border.width} solid ${vars.color.borderStrong01}`,
  selectors: {
    "&[data-entering]": {
      animation: `${fade} ${vars.motion.moderate} ${vars.motion.easing}`,
    },
  },
});

export const list = style({
  outline: "none",
});
