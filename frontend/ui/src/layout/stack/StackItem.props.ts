import type { ReactNode, Ref } from "react";
import type { LayoutItemElement } from "../../foundations/layout";
import type { DataAttributes } from "../../foundations/props";

export interface StackItemProps extends DataAttributes {
  /**
   * Takes the room the other children leave, such as a search field beside its buttons or a scrolling panel in a
   * column; its content may then shrink below its natural size, so a long text ends with an ellipsis and a long list
   * scrolls instead of pushing the others out. Off by default.
   */
  isGrowing?: boolean;
  /**
   * By default an "li" by itself inside a stack rendered as a list, a "div" otherwise; or a landmark such as
   * "aside".
   */
  as?: LayoutItemElement;
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}
