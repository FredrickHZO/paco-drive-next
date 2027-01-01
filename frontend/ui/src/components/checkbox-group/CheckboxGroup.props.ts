import type { ReactNode } from "react";
import type { CheckboxGroupProps as AriaCheckboxGroupProps } from "react-aria-components";
import type { FieldProps } from "../../foundations/props";

// The React Aria props this group offers; add a name here when a new one is needed.
type AriaPickedCheckboxGroupProps = Pick<
  AriaCheckboxGroupProps,
  "value" | "defaultValue" | "onChange" | "isReadOnly"
>;

// With errors, every checkbox of the group turns red and the messages show under it.
export interface CheckboxGroupProps extends FieldProps, AriaPickedCheckboxGroupProps {
  // The checkboxes, each with its own value.
  children: ReactNode;
}
