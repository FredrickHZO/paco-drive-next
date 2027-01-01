import { createVar, style } from "@vanilla-extract/css";
import { colorTransition, disabledCursor } from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

/** Each tile's two colours come from the caller at runtime. */
export const colorVar = createVar();
export const highlightVar = createVar();

export const root = style({
  display: "flex",
  flexDirection: "column",
});

/** Tiles wrap to fewer columns when the space is narrow. */
export const tiles = style({
  display: "grid",
  gridTemplateColumns: `repeat(auto-fill, minmax(${vars.size.swatchTile}, 1fr))`,
  gap: vars.space["03"],
});

/** Swatch, name and tick; the tick keeps its own column, so names line up. */
export const tile = style({
  ...type.bodyCompact01,
  ...colorTransition,
  display: "grid",
  gridTemplateColumns: `${vars.space["08"]} 1fr ${vars.size.icon.md}`,
  alignItems: "center",
  gap: vars.space["04"],
  padding: vars.space["04"],
  background: vars.color.background,
  boxShadow: `inset 0 0 0 ${vars.border.width} ${vars.color.borderSubtle01}`,
  color: vars.color.text.primary,
  cursor: "pointer",
  selectors: {
    "&[data-hovered]:not([data-readonly])": {
      background: vars.color.state.hover,
    },
    "&[data-selected]": {
      background: vars.color.accent.highlight,
      boxShadow: `inset 0 0 0 ${vars.border.focusWidth} ${vars.color.accent.interactive}`,
    },
    "&[data-focus-visible]": {
      outline: `${vars.border.focusWidth} solid ${vars.color.state.focus}`,
      outlineOffset: vars.border.focusWidth,
    },
    "&[data-readonly]": {
      cursor: "default",
    },
    "&[data-disabled]": {
      ...disabledCursor,
      color: vars.color.state.disabledText,
    },
    // A disabled choice keeps its ring, in gray, and loses the highlight.
    "&[data-disabled][data-selected]": {
      background: vars.color.background,
      boxShadow: `inset 0 0 0 ${vars.border.focusWidth} ${vars.color.state.disabledBorder}`,
    },
  },
});

/** The colour above, its highlight below. */
export const swatch = style({
  display: "grid",
  gridTemplateRows: "2fr 1fr",
  width: vars.space["08"],
  height: vars.space["08"],
});

export const swatchColor = style({
  background: colorVar,
});

export const swatchHighlight = style({
  background: highlightVar,
});

/** The 16px tick, centred in its 20px column. */
export const tick = style({
  display: "flex",
  justifyContent: "center",
  color: vars.color.accent.interactive,
  visibility: "hidden",
  selectors: {
    [`${tile}[data-selected] &`]: { visibility: "visible" },
    [`${tile}[data-disabled] &`]: { color: vars.color.state.disabledText },
  },
});
