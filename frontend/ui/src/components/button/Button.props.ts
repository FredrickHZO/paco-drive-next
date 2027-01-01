import type { Ref } from "react";
import type { ButtonProps as AriaButtonProps } from "react-aria-components";
import type { DataAttributes, LabelText } from "../../foundations/props";
import type { IconName } from "../../primitives/icon/Icon.props";

/** Danger is for actions that cannot be undone; warning for ones that stop or pause something the person started. */
export type ButtonKind = "primary" | "secondary" | "tertiary" | "ghost" | "danger" | "warning";

export type ButtonSize = "sm" | "md" | "lg";

// The React Aria props this button offers; add a name here when a new one is needed.
type AriaPickedButtonProps = Pick<AriaButtonProps, "onPress" | "isDisabled" | "isPending" | "type" | "form" | "autoFocus">;

interface CommonButtonProps extends AriaPickedButtonProps, DataAttributes {
  /** "primary" by default. */
  kind?: ButtonKind;
  /** "lg" by default, the size phones always use. */
  size?: ButtonSize;
  ref?: Ref<HTMLButtonElement>;
}

// A label, and optionally an icon on the right that the spinner replaces while pending.
interface LabelledButtonProps extends CommonButtonProps {
  icon?: IconName;
  label?: never;
  children: LabelText;
}

// An icon alone: the button is square and its label shows as a tooltip.
interface IconOnlyButtonProps extends CommonButtonProps {
  icon: IconName;
  label: string;
  children?: never;
}

export type ButtonProps = LabelledButtonProps | IconOnlyButtonProps;
