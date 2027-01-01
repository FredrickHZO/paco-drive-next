import type { Ref } from "react";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";

export interface DialogHeaderProps extends DataAttributes {
  title: LabelText;
  /** What the dialog acts on, in a small line above the title. */
  context?: LabelText;
  /** Wrap or cut, as Truncation says. Wrapping by default, for the title and its context. */
  isTruncated?: Truncation;
  /** The ×'s tooltip. */
  closeLabel: string;
  ref?: Ref<HTMLDivElement>;
}
