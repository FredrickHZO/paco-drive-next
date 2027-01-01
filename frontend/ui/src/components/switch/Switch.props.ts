import type { Ref } from "react";
import type { SwitchProps as AriaSwitchProps } from "react-aria-components";
import type { DataAttributes, FieldProps } from "../../foundations/props";

// The React Aria props this switch offers; add a name here when a new one is needed.
type AriaPickedSwitchProps = Pick<
  AriaSwitchProps,
  "isSelected" | "defaultSelected" | "onChange" | "value" | "isReadOnly" | "autoFocus"
>;

/**
 * Its label sits above, like a field's. React Aria's switch has no required or invalid state of its own, so those
 * show only in the label's mark and the messages under it.
 */
export interface SwitchProps extends FieldProps, AriaPickedSwitchProps, DataAttributes {
  /** Shown after the switch when given, such as "On" and "Off". */
  onText?: string;
  offText?: string;
  /**
   * The switch's input, to focus it or to hand it to a form library. The data-* attributes go to the switch a
   * person presses, since the input itself is hidden.
   */
  ref?: Ref<HTMLInputElement>;
}
