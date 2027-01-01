import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface PageHeaderProps extends DataAttributes {
  /** PageHeader.Crumbs, one PageHeader.Title and PageHeader.Meta, in this order, then PageHeader.Actions. */
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}
