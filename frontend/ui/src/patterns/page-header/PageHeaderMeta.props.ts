import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface PageHeaderMetaProps extends DataAttributes {
  /** A line about the page, running text, such as what it holds. */
  children: ReactNode;
  ref?: Ref<HTMLParagraphElement>;
}
