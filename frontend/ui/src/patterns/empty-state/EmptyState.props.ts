import type { ReactNode, Ref } from "react";
import type { DataAttributes, LabelText } from "../../foundations/props";
import type { HeadingLevel } from "../../primitives/heading/Heading.props";
import type { IconName } from "../../primitives/icon/Icon.props";

export interface EmptyStateProps extends DataAttributes {
  /** One 32px icon; no illustration. */
  icon: IconName;
  title: LabelText;
  /** The title's place in the page structure. 2 by default. */
  titleLevel?: HeadingLevel;
  /** A line or two on what to do, running text. */
  children?: ReactNode;
  /** What the person can do from here, such as one button. */
  action?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}
