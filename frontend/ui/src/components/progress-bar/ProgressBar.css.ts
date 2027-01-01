import { createVar, keyframes, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

/** How far the bar is filled. */
export const valueVar = createVar();

// A quarter of the track, so the sweep runs four of its own widths and then one more, off the far end.
const SWEEP_WIDTH = "25%";
const SWEEP_END = "400%";

const sweep = keyframes({
  from: { transform: "translateX(-100%)" },
  to: { transform: `translateX(${SWEEP_END})` },
});

export const root = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.space["03"],
  width: "100%",
});

/** The label on the left, the value on the right. */
export const texts = style({
  display: "flex",
  justifyContent: "space-between",
  gap: vars.space["03"],
});

export const label = recipe({
  base: type.label01,
  variants: {
    surface: {
      light: { color: vars.color.text.secondary },
      dark: { color: vars.color.shell.secondary },
    },
  },
});

/** A figure, so in Plex Mono, at the label's size. */
export const valueText = recipe({
  base: {
    ...type.code02,
    fontSize: type.label01.fontSize,
    lineHeight: type.label01.lineHeight,
    marginInlineStart: "auto",
  },
  variants: {
    surface: {
      light: { color: vars.color.text.primary },
      dark: { color: vars.color.shell.text },
    },
  },
});

/** The gray track. */
export const track = recipe({
  base: {
    display: "block",
    width: "100%",
    overflow: "hidden",
  },
  variants: {
    size: {
      sm: { height: vars.size.progressTrack },
      md: { height: vars.space["03"] },
    },
    surface: {
      light: { background: vars.color.progressTrack },
      dark: { background: vars.color.shell.hover },
    },
  },
});

/** The accent on light surfaces, white on dark ones; indeterminate, a quarter that sweeps, still with reduced motion. */
export const fill = recipe({
  base: {
    display: "block",
    width: valueVar,
    height: "100%",
  },
  variants: {
    surface: {
      light: { background: vars.color.accent.interactive },
      dark: { background: vars.color.shell.text },
    },
    isIndeterminate: {
      true: {
        width: SWEEP_WIDTH,
        animation: `${sweep} ${vars.motion.sweep} linear infinite`,
        "@media": {
          "(prefers-reduced-motion: reduce)": {
            width: "100%",
            animation: "none",
          },
        },
      },
      false: {},
    },
  },
});
