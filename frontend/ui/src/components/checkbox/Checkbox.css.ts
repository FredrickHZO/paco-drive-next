import { style } from "@vanilla-extract/css";
import { media } from "../../foundations/breakpoints";
import { checkboxStyle } from "../../foundations/checkbox.css";
import { disabledCursor } from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

/** The row and, under it, the checkbox's own messages. */
export const field = style({
  display: "flex",
  flexDirection: "column",
});

/** The whole row: box and label. On phones it is 48px tall, so it is easy to tap. */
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

/** A 16px square; its top sits 1px down so it centres on the 18px line of the label. */
export const box = style({
  ...checkboxStyle.box,
  marginTop: vars.border.width,
  "@media": {
    // The row centres the box on phones, so it needs no nudge.
    [media.belowMd]: { marginTop: 0 },
  },
  selectors: {
    [`${root}[data-hovered]:not([data-readonly]) &`]: {
      background: vars.color.state.hover,
    },
    [`${root}[data-focus-visible] &`]: {
      outline: `${vars.border.focusWidth} solid ${vars.color.state.focus}`,
      outlineOffset: vars.border.width,
    },
    [`${root}[data-selected] &, ${root}[data-indeterminate] &`]: checkboxStyle.on,
    [`${root}[data-invalid] &`]: {
      borderColor: vars.color.support.error,
    },
    [`${root}[data-disabled] &`]: checkboxStyle.disabled,
    [`${root}[data-disabled][data-selected] &, ${root}[data-disabled][data-indeterminate] &`]: checkboxStyle.disabledOn,
    // Not when mixed too: then the dash wins.
    [`${root}[data-selected]:not([data-indeterminate]) &::after`]: checkboxStyle.tick,
    [`${root}[data-indeterminate] &::after`]: checkboxStyle.dash,
  },
});

/** The label and its mark, which may shrink, so a cut label ends in an ellipsis. */
export const label = style({
  minWidth: 0,
});
