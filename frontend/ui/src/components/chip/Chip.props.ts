import type { ToggleButtonProps as AriaToggleButtonProps } from "react-aria-components";
import type { Color } from "../../foundations/color";

// The React Aria props this chip offers; add a name here when a new one is needed.
type AriaPickedChipProps = Pick<
  AriaToggleButtonProps,
  "isSelected" | "defaultSelected" | "onChange" | "isDisabled" | "autoFocus"
>;

export type ChipProps = AriaPickedChipProps & {
  // The colour it takes when on.
  color?: Color;
  children: string;
};
