import type { Ref } from "react";
import type { MenuItemProps as AriaMenuItemProps } from "react-aria-components";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";
import type { IconName } from "../../primitives/icon/Icon.props";

// The React Aria props this item offers; add a name here when a new one is needed.
type AriaPickedMenuItemProps = Pick<AriaMenuItemProps, "onAction" | "isDisabled">;

/** "danger" for an action that destroys something. */
export type MenuItemKind = "default" | "danger";

export interface MenuItemProps extends AriaPickedMenuItemProps, DataAttributes {
  children: LabelText;
  /** 16px, before the text. */
  icon?: IconName;
  /** Written after the text, such as "Ctrl+C"; the caller handles the key itself. */
  shortcut?: string;
  /** "default" by default. */
  kind?: MenuItemKind;
  /** Wrap or cut, as Truncation says. Wrapping by default, for its label. */
  isTruncated?: Truncation;
  ref?: Ref<HTMLDivElement>;
}
