import type { ReactNode } from "react";
import type { FieldMarking } from "../field-label/FieldLabel.props";
import type { ListOption } from "../list-box/ListBox.props";

export type SelectFrameProps = {
  label?: string;
  marking: FieldMarking;
  markingText?: string;
  helpText?: string;
  isInvalid: boolean;
  errors?: string[];
  isDisabled: boolean;
  options: ListOption[];
  // Several choices: checkboxes in the list.
  isMultiple: boolean;
  // What the box shows for the chosen values, none when nothing is chosen.
  renderValue: (values: string[]) => ReactNode;
};
