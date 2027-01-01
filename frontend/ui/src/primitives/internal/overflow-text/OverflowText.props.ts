import type { ReactNode } from "react";
import type { Truncation } from "../../../foundations/props";

export interface OverflowTextProps {
  /** The text: inline content only, since a block inside is clipped with no ellipsis. */
  children: ReactNode;
  isTruncated: Truncation;
  /**
   * What follows the text and is never cut, such as a field's mark: beside the ellipsis, or after the last word. It
   * starts with its own space, as a word after the text does.
   */
  after?: ReactNode;
}
