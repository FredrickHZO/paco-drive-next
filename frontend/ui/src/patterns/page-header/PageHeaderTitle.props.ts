import type { Ref } from "react";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";

export interface PageHeaderTitleProps extends DataAttributes {
  /** The page's name, the page's one h1. */
  children: LabelText;
  /** Wrap or cut, as Truncation says. Wrapping by default. */
  isTruncated?: Truncation;
  ref?: Ref<HTMLHeadingElement>;
}
