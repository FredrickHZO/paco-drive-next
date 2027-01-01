import type { Ref } from "react";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";

/** One place above the page, a link to it. */
export interface PageHeaderCrumb {
  label: LabelText;
  /** Where it leads, as any library link. */
  href: string;
}

export interface PageHeaderCrumbsProps extends DataAttributes {
  /**
   * The places above the page, from the top one down. Below md only the last shows, as a link back ("‹ Parent"); with
   * none, nothing shows there.
   */
  parents: PageHeaderCrumb[];
  /** The page itself, last in the trail, in ink and not a link. */
  current: LabelText;
  /** Wrap or cut, as Truncation says. Wrapping by default, for every place and the link back. */
  isTruncated?: Truncation;
  ref?: Ref<HTMLElement>;
}
