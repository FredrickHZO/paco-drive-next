import type { ReactNode, Ref } from "react";
import type { Responsive } from "../../foundations/breakpoints";
import type { LayoutElement } from "../../foundations/layout";
import type { DataAttributes } from "../../foundations/props";
import type { Space } from "../../foundations/space";

/** How many equal columns: a fixed number from 1 to 16, the page grid's most. */
export type GridColumns = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16;

/**
 * The space between cells, from the spacing scale (1 to 12, no 0), or "hairline": 1px, the smallest. A hairline
 * draws nothing itself: it shows as a line between cells that have a background of their own, such as the
 * library's tiles.
 */
export type GridGap = Space | "hairline";

export interface GridProps extends DataAttributes {
  /**
   * Equal columns, at every width or per breakpoint, such as `{ sm: 4, md: 8, lg: 16 }` for a page (its side
   * column `span={{ sm: "full", lg: 3 }}`) or `{ sm: 1, md: 3, lg: 4 }` for tiles. Required: whoever lays out the
   * page chooses them. A long text inside a cell never widens its column.
   */
  columns: Responsive<GridColumns>;
  /** The same between rows and between columns, at every width. Required, as on Stack. */
  gap: GridGap;
  /** "div" by default. */
  as?: LayoutElement;
  /**
   * The cells, in reading order; each takes one column unless it is a Grid.Item with a span. In a grid rendered as a
   * list, wrap each cell in a Grid.Item, which is then an "li".
   */
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}
