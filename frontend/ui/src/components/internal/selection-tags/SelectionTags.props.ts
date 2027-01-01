import type { MultiselectDisplay } from "../../multiselect/Multiselect.props";
import type { SelectOption } from "../../select/Select.props";

export interface SelectionTagsProps {
  /** The chosen options, in the list's order. */
  chosen: SelectOption[];
  display: MultiselectDisplay;
  chipLimit: number;
  placeholder?: string;
}
