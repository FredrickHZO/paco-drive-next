import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface AppFrameContentProps extends DataAttributes {
  /** The page itself, in a column: controls go inside a layout such as a Stack, not loose in it. */
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}
