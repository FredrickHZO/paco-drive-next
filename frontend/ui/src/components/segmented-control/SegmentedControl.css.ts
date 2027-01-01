import { globalStyle, style } from "@vanilla-extract/css";
import { vars } from "../../foundations/theme.css";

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
