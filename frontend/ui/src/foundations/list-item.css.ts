import type { StyleRule } from "@vanilla-extract/css";
import { media } from "./breakpoints";
import { colorTransition, disabledCursor } from "./interaction";
import { vars } from "./theme.css";
import { type } from "./type.css";

/**
 * An item of a floating list, as plain styles: a select's list and a menu share it. 40px, 48px on phones. The mouse
 * gives the hover gray; the keyboard adds a 2px accent ring, so the two never look alike.
 */
export const listItemStyle = {
  item: {
    ...type.bodyCompact01,
    ...colorTransition,
    display: "flex",
    alignItems: "center",
    gap: vars.space["04"],
    minHeight: vars.size.md,
    paddingInline: vars.space["05"],
    color: vars.color.text.primary,
    cursor: "pointer",
    outline: "none",
    "@media": {
      [media.belowMd]: { minHeight: vars.size.lg },
    },
    selectors: {
      "&[data-hovered], &[data-focused]": {
        background: vars.color.state.hover,
      },
      "&[data-focus-visible]": {
        boxShadow: `inset 0 0 0 ${vars.border.focusWidth} ${vars.color.state.focus}`,
      },
      "&[data-disabled]": {
        ...disabledCursor,
        color: vars.color.state.disabledText,
      },
    },
  },
} satisfies Record<string, StyleRule>;
