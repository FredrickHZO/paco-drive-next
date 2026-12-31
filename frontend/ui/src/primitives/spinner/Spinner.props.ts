import type { Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface SpinnerProps extends DataAttributes {
  ref?: Ref<HTMLSpanElement>;
}
