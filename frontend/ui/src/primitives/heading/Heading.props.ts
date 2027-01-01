import type { ReactNode, Ref } from "react";
import type { DataAttributes, Truncation } from "../../foundations/props";

/** The heading's place in the page structure, the one screen readers follow. */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * How the heading looks, independent of its level. "large-title" is for status pages, 28/36 on phones; never a
 * default.
 */
export type HeadingSize = "display" | "page-title" | "large-title" | "section" | "subsection";

export interface HeadingProps extends DataAttributes {
  level: HeadingLevel;
  /** Follows the level when left out: "page-title" for 1, "section" for 2, "subsection" from 3. */
  size?: HeadingSize;
  /** Wrap or cut, as Truncation says. Wrapping by default. */
  isTruncated?: Truncation;
  children: ReactNode;
  ref?: Ref<HTMLHeadingElement>;
}
