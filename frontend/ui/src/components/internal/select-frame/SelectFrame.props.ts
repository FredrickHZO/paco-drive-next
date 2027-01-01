import type { ReactNode, Ref } from "react";
import type { DataAttributes, FieldErrors, Truncation } from "../../../foundations/props";
import type { SelectOption } from "../../select/Select.props";

export interface SelectFrameProps {
  label?: string;
  /** The field's choice, for its label, help, errors and options. */
  isTruncated: Truncation;
  /** Off by default. */
  isRequired?: boolean;
  /** On by default. */
  hasAsterisk?: boolean;
  optionalText?: string;
  helpText?: string;
  errors?: FieldErrors;
  isDisabled: boolean;
  options: SelectOption[];
  /** Several choices: checkboxes in the list. */
  isMultiple: boolean;
  /** What the box shows for the chosen values, none when nothing is chosen. */
  renderValue: (values: string[]) => ReactNode;
  /** The field's ref and data-* attributes, for the button that opens the list. */
  triggerRef?: Ref<HTMLButtonElement>;
  triggerData?: DataAttributes;
}
