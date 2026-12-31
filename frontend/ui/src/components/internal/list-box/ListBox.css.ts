import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { media } from "../../../foundations/breakpoints";
import { checkboxStyle } from "../../../foundations/checkbox.css";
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
// alike. With one choice the chosen item is bold with a tick; with several, a checkbox comes first.
export const item = recipe({
  base: {
    ...type.bodyCompact01,
    ...colourTransition,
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
  variants: {
    isMultiple: {
      false: {
        justifyContent: "space-between",
        selectors: {
          "&[data-selected]": { fontWeight: weight.semibold },
        },
      },
      true: {},
    },
  },
});

export const checkbox = style({
  ...checkboxStyle.box,
  selectors: {
    [`${item.classNames.base}[data-selected] &`]: checkboxStyle.on,
    [`${item.classNames.base}[data-selected] &::after`]: checkboxStyle.tick,
    [`${item.classNames.base}[data-disabled] &`]: checkboxStyle.disabled,
    [`${item.classNames.base}[data-disabled][data-selected] &`]: checkboxStyle.disabledOn,
  },
});

export const tick = style({
  display: "flex",
  color: vars.color.accent.interactive,
  visibility: "hidden",
  selectors: {
    [`${item.classNames.base}[data-selected] &`]: { visibility: "visible" },
    [`${item.classNames.base}[data-disabled] &`]: { color: vars.color.state.disabledText },
  },
});
