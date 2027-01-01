import type { Ref } from "react";
import type { DataAttributes, LabelText } from "../../foundations/props";

export interface DialogHeaderProps extends DataAttributes {
  title: LabelText;
  /** What the dialog acts on, in a small line above the title. */
  context?: LabelText;
  /** The ×'s tooltip. */
  closeLabel: string;
  ref?: Ref<HTMLDivElement>;
}
