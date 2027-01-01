import { keyframes, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { media } from "../../foundations/breakpoints";
import { vars } from "../../foundations/theme.css";

// The dialog never reaches the top and bottom edges, so the scrim always shows above and below it.
const MAX_HEIGHT = "84%";

// Fades in and rises 16px.
const rise = keyframes({
  from: { opacity: 0, transform: `translateY(${vars.space["05"]})` },
  to: { opacity: 1, transform: "none" },
});

const fade = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

/**
 * As tall as the visible part of the screen, which React Aria measures: a phone's keyboard shrinks it, so the dialog
 * stays above the keyboard.
 */
export const overlay = style({
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "var(--visual-viewport-height)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: vars.color.overlay,
  selectors: {
    "&[data-entering]": {
      animation: `${fade} ${vars.motion.moderate} ${vars.motion.easing}`,
    },
  },
});

/** Full width on phones, as tall as its content; only the body scrolls. */
export const root = recipe({
  base: {
    display: "flex",
    flexDirection: "column",
    maxWidth: "100%",
    maxHeight: MAX_HEIGHT,
    background: vars.color.layer02,
    boxShadow: vars.shadow.float,
    outline: "none",
    selectors: {
      "&[data-entering]": {
        animation: `${rise} ${vars.motion.moderate} ${vars.motion.easing}`,
      },
    },
    "@media": {
      [media.belowMd]: { width: "100%" },
    },
  },
  variants: {
    size: {
      sm: { width: vars.size.dialog.sm },
      md: { width: vars.size.dialog.md },
      lg: { width: vars.size.dialog.lg },
    },
  },
});

export const dialog = style({
  display: "flex",
  flexDirection: "column",
  minHeight: 0,
  outline: "none",
});

/**
 * The form a dialog with onSubmit makes around its parts lays them out as the dialog does, so the body still scrolls.
 */
export const form = style({
  display: "flex",
  flexDirection: "column",
  minHeight: 0,
});
