import { style } from "@vanilla-extract/css";

// The three texts, one row each: crumbs, title, meta. A part left out leaves its row empty, with no height; when the
// actions are taller than the text, the spare height goes to the top row, so the text stays level with their bottom.
const TEXT_ROWS = "1fr auto auto";

/**
 * The texts in a column on the left, the actions beside them, level with the bottom of the text: a grid, so the
 * parts need no wrapper of their own.
 */
export const root = style({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) auto",
  gridTemplateRows: TEXT_ROWS,
});

/** Where each text part sits, in its own style: the first column. */
export const textColumn = {
  gridColumn: 1,
  minWidth: 0,
};
