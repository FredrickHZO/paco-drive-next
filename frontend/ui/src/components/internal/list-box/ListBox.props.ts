import type { Truncation } from "../../../foundations/props";
import type { SelectOption } from "../../select/Select.props";

export interface ListBoxProps {
  /** The field's choice, for each option's name. */
  isTruncated: Truncation;
  options: SelectOption[];
  /** Several choices: a checkbox before each item instead of the bold text and the tick. */
  isMultiple?: boolean;
}
