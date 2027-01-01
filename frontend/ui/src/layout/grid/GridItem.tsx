import { assignInlineVars } from "@vanilla-extract/dynamic";
import { createElement, useContext } from "react";
import { atEveryBreakpoint } from "../../foundations/breakpoints";
import { LayoutListContext } from "../../foundations/layout.context";
import { GridColumnsContext } from "./Grid.context";
import type { GridColumns } from "./Grid.props";
import * as styles from "./GridItem.css";
import type { GridItemProps, GridSpan } from "./GridItem.props";

// From the first line to the last: the whole row, however many columns there are.
const FULL_ROW = "1 / -1";

// At most the grid's columns at that width: `span={3}` on a grid of one column on phones is the whole row there, not
// three columns the browser would add. Outside a grid there is nothing to cap, and grid-column does nothing anyway.
const gridColumnOf = (span: GridSpan, columns: GridColumns | undefined) => {
  if (span === "full") {
    return FULL_ROW;
  }
  const capped = columns === undefined ? span : Math.min(span, columns);
  return `span ${capped}`;
};

/** One cell of a grid that needs more than to sit in it: to span columns, or to be a list item or a landmark. */
export const GridItem = ({ span = 1, as, children, ref, ...data }: GridItemProps) => {
  const isInList = useContext(LayoutListContext);
  const columns = useContext(GridColumnsContext);
  const element = as ?? (isInList ? "li" : "div");
  const spans = atEveryBreakpoint(span);
  const style = assignInlineVars(styles.spanVars, {
    sm: gridColumnOf(spans.sm, columns?.sm),
    md: gridColumnOf(spans.md, columns?.md),
    lg: gridColumnOf(spans.lg, columns?.lg),
    xlg: gridColumnOf(spans.xlg, columns?.xlg),
    max: gridColumnOf(spans.max, columns?.max),
  });

  // createElement, because JSX on a choice of elements would want a ref that fits all of them at once.
  return createElement(element, { ...data, ref, className: styles.root, style, children });
};
