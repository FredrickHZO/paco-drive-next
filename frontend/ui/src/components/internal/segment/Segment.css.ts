import { style } from "@vanilla-extract/css";
import { media } from "../../../foundations/breakpoints";
import { colorTransition, disabledCursor } from "../../../foundations/interaction";
import { vars } from "../../../foundations/theme.css";
import { type } from "../../../foundations/type.css";

/** 40px, 48px on phones. The chosen one is filled with ink, so the accent stays for actions. */
export const root = style({
  ...type.bodyCompact01,
  ...colorTransition,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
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
    "&[data-focus-visible]": {
      outline: `${vars.border.focusWidth} solid ${vars.color.state.focus}`,
      outlineOffset: `calc(-1 * ${vars.border.focusWidth})`,
    },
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
