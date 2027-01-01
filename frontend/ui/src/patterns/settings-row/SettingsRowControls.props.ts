import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface SettingsRowControlsProps extends DataAttributes {
  /** The setting's fields, switches or buttons, one under the other, 16px apart. */
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}
