import type { ButtonProps as AriaButtonProps } from "react-aria-components";
import type { IconNameEnum } from "../../primitives/icon/Icon.enums";
import type { ButtonKindEnum, ButtonSizeEnum } from "./Button.enums";

// The React Aria props this button offers; add a name here when a new one is needed.
type AriaPickedButtonProps = Pick<AriaButtonProps, "onPress" | "isDisabled" | "isPending" | "type" | "form" | "autoFocus">;

type CommonButtonProps = AriaPickedButtonProps & {
  kind?: ButtonKindEnum;
  size?: ButtonSizeEnum;
};

// A label, and optionally an icon on the right that the spinner replaces while pending.
type LabelledButtonProps = CommonButtonProps & {
  icon?: IconNameEnum;
  label?: never;
  children: string;
};

// An icon alone: the button is square and its label shows as a tooltip.
type IconOnlyButtonProps = CommonButtonProps & {
  icon: IconNameEnum;
  label: string;
  children?: never;
};

export type ButtonProps = LabelledButtonProps | IconOnlyButtonProps;
