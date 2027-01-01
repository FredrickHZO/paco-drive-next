import type { ReactNode, Ref } from "react";
import type { Responsive } from "../../foundations/breakpoints";
import type { LayoutItemElement } from "../../foundations/layout";
import type { DataAttributes } from "../../foundations/props";
import type { GridColumns } from "./Grid.props";

/** How many columns a cell takes, or "full" for the whole row at any width. */
export type GridSpan = GridColumns | "full";

export interface GridItemProps extends DataAttributes {
  /**
   * At every width or per breakpoint, such as `{ sm: "full", lg: 3 }`. 1 by default. A number is cut to the grid's
   * columns when it has fewer (`span={2}` on one column takes that one); "full" takes the whole row whatever the
   * count, such as a page's side column on a phone's 4 columns.
   */
  span?: Responsive<GridSpan>;
  /**
   * By default an "li" by itself inside a grid rendered as a list, a "div" otherwise; or a landmark such as
   * "aside".
   */
  as?: LayoutItemElement;
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}
