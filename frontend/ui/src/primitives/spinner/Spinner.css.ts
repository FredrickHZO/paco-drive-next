import { keyframes, style } from "@vanilla-extract/css";
import { vars } from "../../foundations/theme.css";

const turn = keyframes({
  to: { transform: "rotate(360deg)" },
});

/**
 * A ring with one open quarter, the size of the small icon it replaces, in the colour of the text around it. It
 * turns at an even speed: the standard curve would make it pulse. With reduced motion the duration is zero, so it
 * stands still.
 */
export const root = style({
  display: "inline-block",
  flex: "none",
  width: vars.size.icon.sm,
  height: vars.size.icon.sm,
  border: `${vars.border.spinnerWidth} solid currentColor`,
  borderRightColor: "transparent",
  // High-contrast mode would paint the open quarter too, closing the ring.
  forcedColorAdjust: "none",
  borderRadius: vars.radius.round,
  animation: `${turn} ${vars.motion.spinner} linear infinite`,
});
