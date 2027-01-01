import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface PageHeaderActionsProps extends DataAttributes {
  /** The page's buttons, 8px apart, the main one last. */
  children: ReactNode;
  /** Below md in place of the buttons, such as one icon button that opens them as a menu. The buttons by default. */
  compact?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}
