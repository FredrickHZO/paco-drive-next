import type { Ref } from "react";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";
import type { IconName } from "../../primitives/icon/Icon.props";

export interface SideNavItemProps extends DataAttributes {
  /** The item's name. */
  children: LabelText;
  /** Wrap or cut, as Truncation says. Cut by default, for the name. */
  isTruncated?: Truncation;
  /**
   * Where the item leads: a link, which moves the app as the LinkProvider around it says, or loads the page without
   * one. Choosing it closes the side column where it is a menu.
   */
  href: string;
  /** A 16px icon before the name. None by default. */
  icon?: IconName;
  /** The item the app is showing: the accent bar on the left, in bold ink. Off by default. */
  isCurrent?: boolean;
  /** A short value at the right, such as a count. */
  detail?: LabelText;
  /** A red dot at the right, for something that needs attention. Off by default. */
  hasAlert?: boolean;
  /** The link; the data-* attributes go there too. */
  ref?: Ref<HTMLAnchorElement>;
}
