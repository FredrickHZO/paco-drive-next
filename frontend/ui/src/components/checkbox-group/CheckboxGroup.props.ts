import type { ReactNode } from "react";
import type { CheckboxGroupProps as AriaCheckboxGroupProps } from "react-aria-components";
import type { FieldMarking } from "../internal/field-label/FieldLabel.props";

// The React Aria props this group offers; add a name here when a new one is needed.
type AriaPickedCheckboxGroupProps = Pick<
  AriaCheckboxGroupProps,
  "value" | "defaultValue" | "onChange" | "name" | "isDisabled" | "isReadOnly"
>;

export type CheckboxGroupProps = AriaPickedCheckboxGroupProps & {
  label?: string;
  marking?: FieldMarking;
  markingText?: string;
  helpText?: string;
  // Marks every checkbox of the group; the errors show under it.
  isInvalid?: boolean;
  errors?: string[];
  // The checkboxes, each with its own value.
  children: ReactNode;
};
