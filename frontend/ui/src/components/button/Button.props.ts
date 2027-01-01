import type { Ref } from "react";
import type { ButtonProps as AriaButtonProps } from "react-aria-components";
import type { DataAttributes, LabelText, Surface, Truncation } from "../../foundations/props";
import type { IconName } from "../../primitives/icon/Icon.props";

/** Danger is for actions that cannot be undone; warning for ones that interrupt something in progress. */
export type ButtonKind = "primary" | "secondary" | "tertiary" | "ghost" | "danger" | "warning";

export type ButtonSize = "sm" | "md" | "lg";

// The React Aria props this button offers; add a name here when a new one is needed.
type AriaPickedButtonProps = Pick<AriaButtonProps, "onPress" | "isDisabled" | "isPending" | "type" | "form" | "autoFocus">;

interface CommonButtonProps extends AriaPickedButtonProps, DataAttributes {
  /** "primary" by default. */
  kind?: ButtonKind;
  /** "lg" by default, the size every button takes below md; "sm" in a table's rows. */
  size?: ButtonSize;
  /** Wrap or cut, as Truncation says. Wrapping by default, for its label: a label is read whole. */
  isTruncated?: Truncation;
  /**
   * What the button sits on. On "dark", such as the header's bar, a ghost button draws in light ink with a gray hover;
   * primary, secondary, danger and warning carry their own fill and look the same; tertiary is for light surfaces.
   * By default the surface around it: "dark" inside an AppHeader, "light" elsewhere.
   */
  surface?: Surface;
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
