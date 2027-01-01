import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface AppFrameHeaderProps extends DataAttributes {
  /** The app's AppHeader. */
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}
