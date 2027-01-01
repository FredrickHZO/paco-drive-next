import { createVar, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { colorTransition, insetOutline, stateSelector } from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type, weight } from "../../foundations/type.css";

/**
 * The box that takes the drag events, as large as the tile. The parts inside take no pointer, so the link is the one
 * target: a drag crossing the icon or the text neither leaves nor enters again.
 */
export const dropArea = style({
  display: "grid",
  minWidth: 0,
});

/** How far the bar along the bottom edge is filled. */
export const progressVar = createVar();

/**
 * Gray, 16px inside; the hover gray under the pointer, gray 20 while held, a 2px accent ring inside it for the
 * keyboard. Compact: icon, text and arrow in a row. Large: the icon on top, the text and the arrow along the bottom.
 */
export const root = recipe({
  base: {
    ...colorTransition,
    position: "relative",
    display: "grid",
    alignItems: "center",
    columnGap: vars.space["04"],
    minWidth: 0,
    padding: vars.space["05"],
    background: vars.color.layer01,
    color: vars.color.text.primary,
    textDecoration: "none",
    cursor: "pointer",
    outline: "none",
    selectors: {
      [stateSelector.hovered]: { background: vars.color.state.hover },
      [stateSelector.pressed]: { background: vars.color.state.pressed },
      [stateSelector.focusVisible]: insetOutline(vars.color.state.focus),
    },
  },
  variants: {
    size: {
      compact: {
        height: vars.size.tile.compact,
        paddingBlock: 0,
        gridTemplateColumns: "auto minmax(0, 1fr) auto",
      },
      large: {
        height: vars.size.tile.large,
        gridTemplateColumns: "minmax(0, 1fr) auto",
        gridTemplateRows: "1fr auto",
        rowGap: vars.space["03"],
      },
    },
    isHighlighted: {
      true: {
        background: vars.color.accent.highlight,
        boxShadow: `inset 0 0 0 ${vars.border.focusWidth} ${vars.color.accent.interactive}`,
        selectors: {
          [stateSelector.hovered]: { background: vars.color.accent.highlight },
        },
      },
      false: {},
    },
  },
});

/** Compact, the first column; large, the top left, over the text. */
export const icon = style({
  pointerEvents: "none",
  display: "flex",
  alignSelf: "center",
  selectors: {
    [`${root.classNames.variants.size.large} &`]: {
      gridColumn: 1,
      gridRow: 1,
      alignSelf: "start",
    },
  },
});

export const text = style({
  pointerEvents: "none",
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
  selectors: {
    [`${root.classNames.variants.size.large} &`]: {
      gridColumn: 1,
      gridRow: 2,
    },
  },
});

export const label = style({
  ...type.bodyCompact01,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  selectors: {
    [`${root.classNames.variants.isHighlighted.true} &`]: { fontWeight: weight.semibold },
  },
});

export const description = style({
  ...type.label01,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  color: vars.color.text.helper,
  selectors: {
    [`${root.classNames.variants.isHighlighted.true} &`]: { color: vars.color.accent.interactive },
  },
});

/** Gray, and the accent under the pointer. */
export const arrow = style({
  pointerEvents: "none",
  ...colorTransition,
  display: "flex",
  color: vars.color.icon.secondary,
  selectors: {
    [`${root.classNames.base}[data-hovered] &`]: { color: vars.color.accent.interactive },
    [`${root.classNames.variants.size.large} &`]: {
      gridColumn: 2,
      gridRow: 2,
      alignSelf: "end",
    },
  },
});

/** Along the bottom edge, over the tile. */
export const progress = style({
  pointerEvents: "none",
  position: "absolute",
  left: 0,
  bottom: 0,
  width: progressVar,
  height: vars.border.statusWidth,
  background: vars.color.accent.interactive,
});
