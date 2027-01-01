import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

export interface AppFrameSideProps extends DataAttributes {
  /** The header's menu button, below lg, while the column is closed: its tooltip and name, such as "Menu". */
  openLabel: string;
  /** The same button while the column is open, as a ×, such as "Close menu". */
  closeLabel: string;
  /** The app's SideNav. */
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}
