import type { SelectOption } from "../../select/Select.props";

export interface ListBoxProps {
  options: SelectOption[];
  /** Several choices: a checkbox before each item instead of the bold text and the tick. */
  isMultiple?: boolean;
}
