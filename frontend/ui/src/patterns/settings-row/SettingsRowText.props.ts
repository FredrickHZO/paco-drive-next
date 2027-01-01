import type { ReactNode, Ref } from "react";
import type { DataAttributes, LabelText } from "../../foundations/props";
import type { HeadingLevel } from "../../primitives/heading/Heading.props";

export interface SettingsRowTextProps extends DataAttributes {
  /** The setting's name; a control alone in the row may leave out its own label, since this names it. */
  title: LabelText;
  /** The name's place in the page structure, such as 3 under a section's heading. 2 by default. */
  titleLevel?: HeadingLevel;
  /** What it does, running text, under the name. */
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}
