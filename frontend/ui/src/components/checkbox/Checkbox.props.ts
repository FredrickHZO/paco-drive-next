import type { CheckboxProps as AriaCheckboxProps } from "react-aria-components";

// The React Aria props this checkbox offers; add a name here when a new one is needed.
type AriaPickedCheckboxProps = Pick<
  AriaCheckboxProps,
  | "isSelected"
  | "defaultSelected"
  | "isIndeterminate"
  | "onChange"
  | "value"
  | "name"
  | "isDisabled"
  | "isReadOnly"
  | "isInvalid"
  | "autoFocus"
>;

export type CheckboxProps = AriaPickedCheckboxProps & {
  // The label on the right; the whole row is the target.
  children?: string;
};
