import type { ToggleButtonProps as AriaToggleButtonProps } from "react-aria-components";
import type { ColourEnum } from "../../foundations/colour.enums";

// The React Aria props this chip offers; add a name here when a new one is needed.
type AriaPickedChipProps = Pick<
  AriaToggleButtonProps,
  "isSelected" | "defaultSelected" | "onChange" | "isDisabled" | "autoFocus"
>;

export type ChipProps = AriaPickedChipProps & {
  // The colour it takes when on.
  colour?: ColourEnum;
  children: string;
};
