import { style } from "@vanilla-extract/css";
import { media } from "../../foundations/breakpoints";
import { colourTransition, disabledCursor } from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

// The whole row: box and label. On phones it is 48px tall, so it is easy to tap.
export const root = style({
  ...type.bodyCompact01,
  display: "inline-flex",
  alignItems: "flex-start",
  gap: vars.space["03"],
  color: vars.color.text.primary,
  cursor: "pointer",
  "@media": {
    [media.belowMd]: {
      minHeight: vars.size.lg,
      alignItems: "center",
    },
  },
  selectors: {
    // Read only: it can be read but not changed, so it neither reacts to the pointer nor shows the pointer hand.
    "&[data-readonly]": {
      cursor: "default",
    },
    "&[data-disabled]": {
      ...disabledCursor,
      color: vars.color.state.disabledText,
    },
  },
});

// A 16px square; its top sits 1px down so it centres on the 18px line of the label.
export const box = style({
  ...colourTransition,
  position: "relative",
  flex: "none",
  width: vars.size.checkbox,
  height: vars.size.checkbox,
  marginTop: vars.border.width,
  "@media": {
    // The row centres the box on phones, so it needs no nudge.
    [media.belowMd]: { marginTop: 0 },
  },
  border: `${vars.border.width} solid ${vars.color.icon.primary}`,
  selectors: {
    [`${root}[data-hovered]:not([data-readonly]) &`]: {
      background: vars.color.state.hover,
    },
    [`${root}[data-focus-visible] &`]: {
      outline: `${vars.border.focusWidth} solid ${vars.color.state.focus}`,
      outlineOffset: vars.border.width,
    },
    [`${root}[data-selected] &, ${root}[data-indeterminate] &`]: {
      background: vars.color.accent.interactive,
      borderColor: vars.color.accent.interactive,
    },
    [`${root}[data-invalid] &`]: {
      borderColor: vars.color.support.error,
    },
    [`${root}[data-disabled] &`]: {
      borderColor: vars.color.state.disabledBorder,
    },
    [`${root}[data-disabled][data-selected] &, ${root}[data-disabled][data-indeterminate] &`]: {
      background: vars.color.state.disabledFill,
      borderColor: vars.color.state.disabledFill,
    },
    // The tick: two white sides of a small rectangle, turned. Not when mixed too: then the dash wins.
    [`${root}[data-selected]:not([data-indeterminate]) &::after`]: {
      content: '""',
      position: "absolute",
      // A turned L only looks centred a little above the middle.
      top: "45%",
      left: "50%",
      width: vars.space["03"],
      height: vars.space["02"],
      borderLeft: `${vars.border.markWidth} solid ${vars.color.text.onColor}`,
      borderBottom: `${vars.border.markWidth} solid ${vars.color.text.onColor}`,
      transform: "translate(-50%, -50%) rotate(-45deg)",
    },
    // "Some": a white dash.
    [`${root}[data-indeterminate] &::after`]: {
      content: '""',
      position: "absolute",
      top: "50%",
      left: "50%",
      width: vars.space["03"],
      borderBottom: `${vars.border.markWidth} solid ${vars.color.text.onColor}`,
      transform: "translate(-50%, -50%)",
    },
  },
});
