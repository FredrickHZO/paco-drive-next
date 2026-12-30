import type { SwitchProps as AriaSwitchProps } from "react-aria-components";

// The React Aria props this switch offers; add a name here when a new one is needed.
type AriaPickedSwitchProps = Pick<
  AriaSwitchProps,
  "isSelected" | "defaultSelected" | "onChange" | "value" | "name" | "isDisabled" | "isReadOnly" | "autoFocus"
>;

export type SwitchProps = AriaPickedSwitchProps & {
  // Above the switch, like a field's label.
  label?: string;
  helpText?: string;
  // Shown after the switch when given, such as "On" and "Off".
  onText?: string;
  offText?: string;
};
