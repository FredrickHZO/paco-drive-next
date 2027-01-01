import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

/** "li" inside a stack rendered as "ul" or "ol". */
export type StackItemElement = "div" | "li";

export interface StackItemProps extends DataAttributes {
  /**
   * Takes the room the other children leave, such as a search field beside its buttons or a scrolling panel in a
   * column; its content may then shrink below its natural size, so a long text ends with an ellipsis and a long list
   * scrolls instead of pushing the others out. Off by default.
   */
  isGrowing?: boolean;
  /** "div" by default. */
  as?: StackItemElement;
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}
