import { globalStyle, style } from "@vanilla-extract/css";
import { media } from "../../foundations/breakpoints";
import { colorTransition, disabledCursor, insetOutline } from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

export const root = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
});

export const segments = style({
  display: "inline-flex",
  maxWidth: "100%",
  border: `${vars.border.width} solid ${vars.color.borderStrong01}`,
});

// A rule on the left of every segment but the first, on the segment itself whether it stands alone (a label) or sits
// in a tooltip's wrapper (a span around its label), so the focus ring always covers it.
globalStyle(`${segments} > * + label, ${segments} > * + span > label`, {
  borderLeft: `${vars.border.width} solid ${vars.color.borderStrong01}`,
});

// Segment, a part of the SegmentedControl only
/** 40px, 48px on phones. The chosen one is filled with ink, so the accent stays for actions. */
export const segment = style({
  ...type.bodyCompact01,
  ...colorTransition,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 0,
  overflowWrap: "anywhere",
  minHeight: vars.size.md,
  paddingInline: vars.space["05"],
  color: vars.color.text.primary,
  cursor: "pointer",
  "@media": {
    [media.belowMd]: { minHeight: vars.size.lg },
  },
  selectors: {
    "&[data-hovered]": {
      background: vars.color.state.hover,
    },
    "&[data-selected]": {
      background: vars.color.text.primary,
      color: vars.color.text.onColor,
    },
    "&[data-focus-visible]": insetOutline(vars.color.state.focus),
    "&[data-readonly]": {
      cursor: "default",
    },
    "&[data-disabled]": {
      ...disabledCursor,
      color: vars.color.state.disabledText,
    },
    "&[data-disabled][data-selected]": {
      background: vars.color.state.disabledFill,
      color: vars.color.state.disabledTextOnColor,
    },
  },
});
