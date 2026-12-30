import type { ButtonProps as AriaButtonProps } from "react-aria-components";
import type { IconNameEnum } from "../icon/Icon.enums";
import type { ButtonKindEnum, ButtonSizeEnum } from "./Button.enums";

export type ButtonProps = Omit<AriaButtonProps, "className" | "style" | "children"> & {
  kind?: ButtonKindEnum;
  size?: ButtonSizeEnum;
  // Sits on the right; the spinner takes its place while the button is pending.
  icon?: IconNameEnum;
  children: string;
};
