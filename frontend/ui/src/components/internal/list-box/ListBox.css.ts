import { style } from "@vanilla-extract/css";
import { media } from "../../../foundations/breakpoints";
import { colourTransition, disabledCursor } from "../../../foundations/interaction";
import { vars } from "../../../foundations/theme.css";
import { type, weight } from "../../../foundations/type.css";

// At most eight items, 40px or 48px on phones, then the list scrolls inside itself.
const VISIBLE_ITEMS = 8;

export const root = style({
  maxHeight: `calc(${vars.size.md} * ${VISIBLE_ITEMS})`,
  overflowY: "auto",
  outline: "none",
  "@media": {
    [media.belowMd]: { maxHeight: `calc(${vars.size.lg} * ${VISIBLE_ITEMS})` },
  },
});

// 40px, 48px on phones. The mouse gives the hover gray; the keyboard adds a 2px accent ring, so the two never look
// alike. The chosen item is bold with a tick.
export const item = style({
  ...type.bodyCompact01,
  ...colourTransition,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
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
    "&[data-selected]": {
      fontWeight: weight.semibold,
    },
    "&[data-disabled]": {
      ...disabledCursor,
      color: vars.color.state.disabledText,
    },
  },
});

export const tick = style({
  display: "flex",
  color: vars.color.accent.interactive,
  visibility: "hidden",
  selectors: {
    [`${item}[data-selected] &`]: { visibility: "visible" },
    [`${item}[data-disabled] &`]: { color: vars.color.state.disabledText },
  },
});
