import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { media } from "../../foundations/breakpoints";
import { listItemStyle } from "../../foundations/list-item.css";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

// One line of text, the height the icon and the shortcut line up with.
const LINE = type.bodyCompact01.lineHeight;

// The padding that centres one line in the item's height, so a text that wraps keeps its icon and shortcut beside
// its first line.
const paddingFor = (height: string) => `calc((${height} - ${LINE}) / 2)`;

/** A danger item is crimson; under the pointer or the keyboard it fills crimson with white text, as in Carbon. */
export const root = recipe({
  base: [
    listItemStyle.item,
    {
      alignItems: "flex-start",
      paddingBlock: paddingFor(vars.size.md),
      "@media": {
        [media.belowMd]: { paddingBlock: paddingFor(vars.size.lg) },
      },
    },
  ],
  variants: {
    kind: {
      default: {},
      danger: {
        color: vars.color.text.error,
        selectors: {
          "&[data-hovered], &[data-focused]": {
            background: vars.color.support.error,
            color: vars.color.text.onColor,
          },
        },
      },
    },
  },
});

export const icon = style({
  display: "flex",
  alignItems: "center",
  flex: "none",
  height: LINE,
});

/**
 * Takes the room left, so the shortcut sits at the right edge. A long text wraps, never cut: an action must be read
 * whole, on phones too, where no tooltip could show it.
 */
export const label = style({
  flex: 1,
  minWidth: 0,
  overflowWrap: "anywhere",
});

const danger = root.classNames.variants.kind.danger;

/** Gray like the rest of a disabled item; white with the rest of the text when a danger item fills crimson. */
export const shortcut = style({
  flex: "none",
  color: vars.color.text.secondary,
  selectors: {
    [`${root.classNames.base}[data-disabled] &`]: {
      color: "inherit",
    },
    [`${danger}[data-hovered] &, ${danger}[data-focused] &`]: {
      color: "inherit",
    },
  },
});
