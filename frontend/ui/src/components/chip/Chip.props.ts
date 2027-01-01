import type { Ref } from "react";
import type { ToggleButtonProps as AriaToggleButtonProps } from "react-aria-components";
import type { Color } from "../../foundations/color";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";

// The React Aria props this chip offers; add a name here when a new one is needed.
type AriaPickedChipProps = Pick<
  AriaToggleButtonProps,
  "isSelected" | "defaultSelected" | "onChange" | "isDisabled" | "autoFocus"
>;

export interface ChipProps extends AriaPickedChipProps, DataAttributes {
  /** The color it takes when on; "accent" by default. */
  color?: Color;
  /** Wrap or cut, as Truncation says. Cut by default, for its label. */
  isTruncated?: Truncation;
  children: LabelText;
  ref?: Ref<HTMLButtonElement>;
}
