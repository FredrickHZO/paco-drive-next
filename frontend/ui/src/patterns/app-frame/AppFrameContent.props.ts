import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface AppFrameContentProps extends DataAttributes {
  /** The page itself. */
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}
