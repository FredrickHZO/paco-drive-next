import type { MenuItemProps as AriaMenuItemProps } from "react-aria-components";
import type { IconNameEnum } from "../../primitives/icon/Icon.enums";

// The React Aria props this item offers; add a name here when a new one is needed.
type AriaPickedMenuItemProps = Pick<AriaMenuItemProps, "onAction" | "isDisabled">;

export type MenuItemProps = AriaPickedMenuItemProps & {
  children: string;
  // 16px, before the text.
  icon?: IconNameEnum;
  // Written after the text, such as "Ctrl+C".
  shortcut?: string;
  // An action that destroys something.
  isDanger?: boolean;
};
