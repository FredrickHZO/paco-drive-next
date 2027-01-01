import { createVar, keyframes, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { vars } from "../../foundations/theme.css";
import { type, weight } from "../../foundations/type.css";

/** How far the bar is filled, from the toast's progress. */
export const progressVar = createVar();

// The status bar on the left, drawn inside the box so it takes no room from the text.
const bar = (color: string) => `inset ${vars.border.statusWidth} 0 0 ${color}, ${vars.shadow.float}`;

// Fades in and rises 8px.
const rise = keyframes({
  from: { opacity: 0, transform: `translateY(${vars.space["03"]})` },
  to: { opacity: 1, transform: "none" },
});

/** Dark, 16px inside; the content and the × side by side, the × on the first line. */
export const root = recipe({
  base: {
    display: "flex",
    alignItems: "flex-start",
    gap: vars.space["04"],
    padding: vars.space["05"],
    background: vars.color.toast.background,
    color: vars.color.toast.text,
    boxShadow: vars.shadow.float,
    outline: "none",
    animation: `${rise} ${vars.motion.moderate} ${vars.motion.easing}`,
  },
  variants: {
    kind: {
      error: { boxShadow: bar(vars.color.toast.error) },
      warning: { boxShadow: bar(vars.color.toast.warning) },
      success: { boxShadow: bar(vars.color.toast.success) },
      info: {},
    },
    isFolded: {
      true: { display: "none" },
      false: {},
    },
  },
});

/** The parts 8px apart. */
export const content = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.space["03"],
  flexGrow: 1,
  minWidth: 0,
  ...type.bodyCompact01,
});

export const heading = style({
  display: "flex",
  alignItems: "baseline",
  gap: vars.space["04"],
});

/** Body text in 600, so its 20px line matches the ×. */
export const title = style({
  ...type.body01,
  fontWeight: weight.semibold,
  flexGrow: 1,
  minWidth: 0,
});

export const progressText = style({
  ...type.code02,
  flexShrink: 0,
});

export const track = style({
  height: vars.size.progressTrack,
  background: vars.color.toast.raised,
});

export const fill = style({
  width: progressVar,
  height: "100%",
  background: vars.color.toast.text,
});

export const description = style({
  ...type.label01,
  color: vars.color.toast.secondary,
});

/** Dots, not the circles it would take from the region's list. */
export const list = style({
  ...type.label01,
  margin: 0,
  listStyle: "disc",
  paddingLeft: vars.space["05"],
  color: vars.color.toast.secondary,
});
