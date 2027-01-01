import type { ReactNode, Ref } from "react";
import type { DataAttributes, Truncation } from "../../foundations/props";

export interface PageHeaderMetaProps extends DataAttributes {
  /** A line about the page, running text, such as what it holds. */
  children: ReactNode;
  /** Wrap or cut, as Truncation says. Wrapping by default. */
  isTruncated?: Truncation;
  ref?: Ref<HTMLParagraphElement>;
}
