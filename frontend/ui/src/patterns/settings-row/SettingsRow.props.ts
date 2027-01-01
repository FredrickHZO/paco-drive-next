import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface SettingsRowProps extends DataAttributes {
  /** SettingsRow.Text, then SettingsRow.Controls. */
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}
