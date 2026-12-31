import { Menu as AriaMenu, MenuTrigger, Popover } from "react-aria-components";
import * as styles from "./Menu.css";
import type { MenuProps } from "./Menu.props";
import { MenuItem } from "./MenuItem";
import { MenuSeparator } from "./MenuSeparator";

// A list of actions under the button that opens it. React Aria keeps that button pressed while the menu is open.
export const Menu = ({ trigger, children }: MenuProps) => (
  <MenuTrigger>
    {trigger}

    <Popover
      className={styles.root}
      placement="bottom end"
      offset={0}
    >
      <AriaMenu className={styles.list}>
        {children}
      </AriaMenu>
    </Popover>
  </MenuTrigger>
);

Menu.Item = MenuItem;
Menu.Separator = MenuSeparator;
