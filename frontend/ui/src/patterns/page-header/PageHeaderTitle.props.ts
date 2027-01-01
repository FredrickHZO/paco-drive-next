import type { Ref } from "react";
import type { DataAttributes, LabelText } from "../../foundations/props";

export interface PageHeaderTitleProps extends DataAttributes {
  /** The page's name, the page's one h1: on one line below md, cut with an ellipsis. */
  children: LabelText;
  ref?: Ref<HTMLHeadingElement>;
}
