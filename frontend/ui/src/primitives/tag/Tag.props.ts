import type { Ref } from "react";
import type { Color } from "../../foundations/color";
import type { DataAttributes, LabelText } from "../../foundations/props";

export interface TagProps extends DataAttributes {
  /** "gray" by default. */
  color?: Color;
  children: LabelText;
  ref?: Ref<HTMLSpanElement>;
}
