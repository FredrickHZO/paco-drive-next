import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface SideNavProps extends DataAttributes {
  /** The items, as SideNav.Item, in their order: nothing else goes in the list. */
  children: ReactNode;
  /** At the bottom of the column, under the items, such as a version line. */
  footer?: ReactNode;
  ref?: Ref<HTMLElement>;
}
