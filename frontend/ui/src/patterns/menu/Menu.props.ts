import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface MenuProps extends DataAttributes {
  /** The library's button that opens the menu, such as an icon-only ⋯; anything else does not open it. */
  trigger: ReactNode;
  /** Menu.Item and Menu.Separator. */
  children: ReactNode;
  /** The list of items; the data-* attributes go there too. */
  ref?: Ref<HTMLDivElement>;
}
