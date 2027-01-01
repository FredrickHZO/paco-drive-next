import type { ReactNode } from "react";
import type { ListOption } from "../list-box/ListBox.props";

export interface SelectFrameProps {
  label?: string;
  // Off by default.
  isRequired?: boolean;
  // On by default.
  hasAsterisk?: boolean;
  optionalText?: string;
  helpText?: string;
  errors?: string[];
  isDisabled: boolean;
  options: ListOption[];
  // Several choices: checkboxes in the list.
  isMultiple: boolean;
  // What the box shows for the chosen values, none when nothing is chosen.
  renderValue: (values: string[]) => ReactNode;
}
