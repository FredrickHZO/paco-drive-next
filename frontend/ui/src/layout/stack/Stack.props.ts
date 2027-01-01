import type { ReactNode, Ref } from "react";
import type { LayoutElement } from "../../foundations/layout";
import type { DataAttributes } from "../../foundations/props";
import type { Space } from "../../foundations/space";

export type StackDirection = "column" | "row";

/** Where the children sit across the direction: in a row, top to bottom; in a column, left to right. */
export type StackAlign = "start" | "center" | "end" | "stretch" | "baseline";

/** How the children share the room along the direction. */
export type StackJustify = "start" | "center" | "end" | "between";

export interface StackProps extends DataAttributes {
  /** The space between children, from the spacing scale. Required: whoever lays out the page chooses it. */
  gap: Space;
  /** "column" by default. */
  direction?: StackDirection;
  /** "stretch" by default, as in CSS: in a row the children take its height, in a column its width. */
  align?: StackAlign;
  /** "start" by default. */
  justify?: StackJustify;
  /** Children that do not fit go on to a new line, the same gap apart. Off by default. */
  isWrapping?: boolean;
  /** "div" by default. */
  as?: LayoutElement;
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}
