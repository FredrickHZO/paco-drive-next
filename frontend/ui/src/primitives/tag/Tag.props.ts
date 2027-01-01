import type { Ref } from "react";
import type { Color } from "../../foundations/color";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";

export interface TagProps extends DataAttributes {
  /** "gray" by default. */
  color?: Color;
  /** Wrap or cut, as Truncation says. Cut by default, for its text. */
  isTruncated?: Truncation;
  children: LabelText;
  ref?: Ref<HTMLSpanElement>;
}
