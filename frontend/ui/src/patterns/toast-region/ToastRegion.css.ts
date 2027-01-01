import { createVar, keyframes, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { media } from "../../foundations/breakpoints";
import { stateSelector } from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type, weight } from "../../foundations/type.css";

// The region scrolls when the unfolded toasts are too many, and a scrolling box cuts what leaves it: it reaches 8px
// past the toasts, as far as their shadow and the 8px they rise from, and sits that much closer to the corner.
const REACH = vars.space["03"];
const FROM_CORNER = `calc(${vars.space["05"]} - ${REACH})`;

/**
 * 400px of toasts, 16px from the bottom right corner; on phones full width with 16px on each side. Reversed, so the
 * "+N more" line sits above the toasts and an overflowing region starts scrolled to the newest.
 */
export const root = style({
  position: "fixed",
  right: FROM_CORNER,
  bottom: FROM_CORNER,
  display: "flex",
  flexDirection: "column-reverse",
  gap: vars.space["03"],
  width: `calc(${vars.size.toast} + 2 * ${REACH})`,
  maxHeight: `calc(100% - 2 * ${FROM_CORNER})`,
  padding: REACH,
  overflowY: "auto",
  outline: "none",
  "@media": {
    [media.belowMd]: {
      left: FROM_CORNER,
      width: "auto",
    },
  },
});

/** The newest toast is first in the list and last on screen, nearest the corner. */
export const list = style({
  display: "flex",
  flexDirection: "column-reverse",
  gap: vars.space["03"],
  margin: 0,
  padding: 0,
  listStyle: "none",
});

/** The line that unfolds the toasts past the ones shown: one step lighter than a toast, in small type. */
export const more = style({
  ...type.label01,
  flexShrink: 0,
  paddingBlock: vars.space["03"],
  paddingInline: vars.space["05"],
  border: 0,
  background: vars.color.toast.raised,
  color: vars.color.toast.text,
  textAlign: "left",
  cursor: "pointer",
  outline: "none",
  selectors: {
    [stateSelector.focusVisible]: {
      outline: `${vars.border.focusWidth} solid ${vars.color.toast.text}`,
    },
  },
});

// Toast, a part of the ToastRegion only
/** How far the bar is filled, from the toast's progress. */
export const toastProgressVar = createVar();

// The status bar on the left, drawn inside the box so it takes no room from the text.
const bar = (color: string) => `inset ${vars.border.statusWidth} 0 0 ${color}, ${vars.shadow.float}`;

// Fades in and rises 8px.
const rise = keyframes({
  from: { opacity: 0, transform: `translateY(${vars.space["03"]})` },
  to: { opacity: 1, transform: "none" },
});

/** Dark, 16px inside; the content and the × side by side, the × on the first line. */
export const toast = recipe({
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
export const toastContent = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.space["03"],
  flexGrow: 1,
  minWidth: 0,
  ...type.bodyCompact01,
});

export const toastHeading = style({
  display: "flex",
  alignItems: "baseline",
  gap: vars.space["04"],
});

/** Body text in 600, so its 20px line matches the ×. */
export const toastTitle = style({
  ...type.body01,
  fontWeight: weight.semibold,
  flexGrow: 1,
  minWidth: 0,
});

export const toastProgressText = style({
  ...type.code02,
  flexShrink: 0,
});

export const toastTrack = style({
  height: vars.size.progressTrack,
  background: vars.color.toast.raised,
});

export const toastFill = style({
  width: toastProgressVar,
  height: "100%",
  background: vars.color.toast.text,
});

export const toastDescription = style({
  ...type.label01,
  color: vars.color.toast.secondary,
});

/** Dots, not the circles it would take from the region's list. */
export const toastList = style({
  ...type.label01,
  margin: 0,
  listStyle: "disc",
  paddingLeft: vars.space["05"],
  color: vars.color.toast.secondary,
});
