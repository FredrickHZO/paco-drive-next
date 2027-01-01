import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { media } from "../../../foundations/breakpoints";
import { checkboxStyle } from "../../../foundations/checkbox.css";
import { listItemStyle } from "../../../foundations/list-item.css";
import { vars } from "../../../foundations/theme.css";
import { weight } from "../../../foundations/type.css";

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

/** With one choice the chosen item is bold with a tick; with several, a checkbox comes first. */
export const item = recipe({
  base: listItemStyle.item,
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
