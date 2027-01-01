import type { Truncation } from "../../../foundations/props";
import type { FieldMarkProps } from "../field-mark/FieldMark.props";

/** The label and, after it, its mark. */
export interface FieldLabelProps extends FieldMarkProps {
  label: string;
  /** The field's choice: cut, the label keeps its mark beside it. */
  isTruncated: Truncation;
  /** "span" where the control is already a <label>, such as a switch, which cannot hold another one. */
  elementType?: "label" | "span";
}
