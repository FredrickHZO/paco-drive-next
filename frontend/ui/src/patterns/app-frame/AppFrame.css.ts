import { createVar, style } from "@vanilla-extract/css";
import { media } from "../../foundations/breakpoints";
import { vars } from "../../foundations/theme.css";

// The page grid of DESIGN.md from lg: 16 columns, 32px apart.
export const PAGE_COLUMNS = 16;
const PAGE_GAPS = PAGE_COLUMNS - 1;

// One column of the page at its widest: 16 of them and their 15 gaps make the 1584px past which the page stops growing.
const WIDEST_COLUMN = `calc((${vars.size.page} - ${PAGE_GAPS} * ${vars.space["07"]}) / ${PAGE_COLUMNS})`;

const oneColumn = (margin: string) =>
  `[full-start] ${margin} [page-start] minmax(0, 1fr) [page-end] ${margin} [full-end]`;

const pageColumns = `repeat(${PAGE_COLUMNS}, minmax(0, ${WIDEST_COLUMN}))`;

const pageGrid = `[full-start] minmax(0, 1fr) [page-start] ${pageColumns} [page-end] minmax(0, 1fr) [full-end]`;

/** The side column's grid-column from lg, and the content's: beside it, or the whole page without one. */
export const sideColumnVar = createVar();
export const contentColumnVar = createVar();

/**
 * Named lines: the header runs from full-start to full-end, edge to edge; the side column and the content sit between
 * page-start and page-end. Below lg the page is one column between the margins, 16px on phones and 32px from md. From
 * lg it is the 16 columns, and the gap before the first one is the 32px margin. Once the page is 1584px wide (on
 * screens of 1648px) it stops growing and the margins take the rest, so it sits in the middle.
 */
export const root = style({
  display: "grid",
  gridTemplateColumns: oneColumn(vars.space["05"]),
  gridTemplateRows: "auto auto 1fr",
  minHeight: "100dvh",
  // Its own stacking layer: the header's rank counts only inside it, under what opens over the page.
  isolation: "isolate",
  background: vars.color.background,
  "@media": {
    [media.md]: {
      gridTemplateColumns: oneColumn(vars.space["07"]),
    },
    [media.lg]: {
      gridTemplateColumns: pageGrid,
      gridTemplateRows: "auto 1fr",
      columnGap: vars.space["07"],
    },
  },
});
