import type { ButtonProps as AriaButtonProps } from "react-aria-components";
import type { IconNameEnum } from "../../../primitives/icon/Icon.enums";

// The React Aria props this button offers; slot ties it to a field's own buttons, such as a number field's − and +.
type AriaPickedFieldButtonProps = Pick<AriaButtonProps, "slot" | "isDisabled" | "onPress">;

export type FieldButtonProps = AriaPickedFieldButtonProps & {
  icon: IconNameEnum;
};
