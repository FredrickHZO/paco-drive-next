import type { ReactNode, Ref } from "react";
import type { CheckboxProps as AriaCheckboxProps } from "react-aria-components";
import type { DataAttributes, FieldProps } from "../../foundations/props";

// The React Aria props this checkbox offers; add a name here when a new one is needed.
type AriaPickedCheckboxProps = Pick<
  AriaCheckboxProps,
  "isSelected" | "defaultSelected" | "isIndeterminate" | "onChange" | "value" | "isReadOnly" | "autoFocus"
>;

/**
 * A field of its own, such as "I accept the terms", or one box of a checkbox group, which then holds the label, the
 * mark and the messages. Its label is its children, on the right of the box.
 */
export interface CheckboxProps
  extends Omit<FieldProps, "label">,
    AriaPickedCheckboxProps,
    DataAttributes {
  /** The label on the right, any text or elements (a link to the terms); the whole row is the target. */
  children?: ReactNode;
  /**
   * The checkbox's input, to focus it or to hand it to a form library. The data-* attributes go to the row a person
   * presses, since the input itself is hidden.
   */
  ref?: Ref<HTMLInputElement>;
}
