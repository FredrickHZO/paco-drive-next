import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface DialogBodyProps extends DataAttributes {
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}
