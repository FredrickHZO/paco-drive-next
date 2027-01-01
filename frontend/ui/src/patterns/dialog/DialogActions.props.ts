import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface DialogActionsProps extends DataAttributes {
  /**
   * The library's buttons, 48px (the large size), the main one last; in a dialog with onSubmit, the main one may be
   * type="submit".
   */
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}
