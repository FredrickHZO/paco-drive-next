import type { ReactNode, Ref } from "react";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";
import type { IconName } from "../../primitives/icon/Icon.props";

export interface StatusPageProps extends DataAttributes {
  /** 48px on wide screens, 32px on phones. */
  icon: IconName;
  /** What happened, the page's one h1. */
  title: LabelText;
  /** Wrap or cut, as Truncation says. Wrapping by default, for the title, the text and the code. */
  isTruncated?: Truncation;
  /** Why, and what the person can do, running text. */
  children?: ReactNode;
  /** The buttons or links out of here, 8px apart. */
  actions?: ReactNode;
  /** A line in Plex Mono under the text, such as a code to pass on to whoever can help. */
  detail?: LabelText;
  ref?: Ref<HTMLDivElement>;
}
