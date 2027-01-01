import { style } from "@vanilla-extract/css";
import { media } from "../../foundations/breakpoints";
import { colorTransition, disabledCursor } from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

export const root = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
});

/** What the person clicks: the label, the track and the state text, no wider than they are. */
export const toggle = style({
  display: "inline-flex",
  maxWidth: "100%",
  flexDirection: "column",
  alignItems: "flex-start",
  minWidth: 0,
  overflowWrap: "anywhere",
  cursor: "pointer",
  selectors: {
    "&[data-readonly]": {
      cursor: "default",
    },
    "&[data-disabled]": disabledCursor,
  },
});

/** On phones the row is 48px tall, so it is easy to tap. */
export const control = style({
  ...type.bodyCompact01,
  display: "flex",
  alignItems: "center",
  gap: vars.space["03"],
  color: vars.color.text.secondary,
  "@media": {
    [media.belowMd]: { minHeight: vars.size.lg },
  },
  selectors: {
    [`${toggle}[data-disabled] &`]: {
      color: vars.color.state.disabledText,
    },
  },
});

/** The 16px knob sits 4px inside and travels 24px. */
export const track = style({
  ...colorTransition,
  position: "relative",
  flex: "none",
  width: vars.size.switch.width,
  height: vars.size.switch.height,
  borderRadius: vars.radius.pill,
  background: vars.color.borderStrong01,
  selectors: {
    [`${toggle}[data-hovered]:not([data-readonly]) &`]: {
      background: vars.color.text.secondary,
    },
    [`${toggle}[data-selected] &`]: {
      background: vars.color.accent.interactive,
    },
    [`${toggle}[data-selected][data-hovered]:not([data-readonly]) &`]: {
      background: vars.color.accent.hover,
    },
    [`${toggle}[data-focus-visible] &`]: {
      outline: `${vars.border.focusWidth} solid ${vars.color.state.focus}`,
      outlineOffset: vars.border.focusWidth,
    },
    [`${toggle}[data-disabled] &`]: {
      background: vars.color.state.disabledFill,
    },
  },
});

export const knob = style({
  position: "absolute",
  top: vars.space["02"],
  left: vars.space["02"],
  width: vars.space["05"],
  height: vars.space["05"],
  borderRadius: vars.radius.round,
  background: vars.color.text.onColor,
  transitionProperty: "transform",
  transitionDuration: vars.motion.fast,
  transitionTimingFunction: vars.motion.easing,
  selectors: {
    [`${toggle}[data-selected] &`]: {
      transform: `translateX(${vars.space["06"]})`,
    },
  },
});

/** Both texts share one cell and the hidden one keeps its room, so flipping never moves anything. */
export const stateTexts = style({
  display: "grid",
});

export const onText = style({
  gridArea: "1 / 1",
  visibility: "hidden",
  selectors: {
    [`${toggle}[data-selected] &`]: { visibility: "visible" },
  },
});

export const offText = style({
  gridArea: "1 / 1",
  selectors: {
    [`${toggle}[data-selected] &`]: { visibility: "hidden" },
  },
});
