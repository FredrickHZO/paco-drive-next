import { vars } from "./theme.css";

// What every interactive component shares, written once: React Aria's state attributes, the focus rings, the colour
// transition and the disabled cursor.

export const stateSelector = {
  hovered: "&[data-hovered]",
  pressed: "&[data-pressed]",
  focusVisible: "&[data-focus-visible]",
  disabled: "&[data-disabled]",
  pending: "&[data-pending]",
  invalid: "&[data-invalid]",
};

// A 2px ring at the edge with a 1px white line inside it, for controls with a 1px border: the border takes the ring
// colour and a shadow inside it adds the second pixel. The transparent outline is what Windows high-contrast mode
// shows, since it removes shadows.
const ring = (color: string) => {
  const ringInside = `inset 0 0 0 calc(${vars.border.focusWidth} - ${vars.border.width}) ${color}`;
  const whiteLine = `inset 0 0 0 ${vars.border.focusWidth} ${vars.color.background}`;

  return {
    outline: `${vars.border.focusWidth} solid transparent`,
    outlineOffset: `calc(-1 * ${vars.border.focusWidth})`,
    borderColor: color,
    boxShadow: `${ringInside}, ${whiteLine}`,
  };
};

export const focusRing = {
  accent: ring(vars.color.state.focus),
  danger: ring(vars.color.state.focusDanger),
  warning: ring(vars.color.state.focusWarning),
};

/**
 * A 2px outline drawn inside the edge, for controls with no border of their own (rows, segments, the squares of a
 * dark bar), so it never spills onto a neighbour.
 */
export const insetOutline = (color: string) => ({
  outline: `${vars.border.focusWidth} solid ${color}`,
  outlineOffset: `calc(-1 * ${vars.border.focusWidth})`,
});

/** Hover and press change colours in 110ms on the one curve; zero with reduced motion. */
export const colorTransition = {
  transitionProperty: "background-color, border-color, color",
  transitionDuration: vars.motion.fast,
  transitionTimingFunction: vars.motion.easing,
};

export const disabledCursor = {
  cursor: "not-allowed",
};

export const pendingCursor = {
  cursor: "progress",
};
