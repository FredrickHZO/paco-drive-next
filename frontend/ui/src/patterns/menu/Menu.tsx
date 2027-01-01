import { Menu as AriaMenu, MenuTrigger, Popover } from "react-aria-components";
import { SurfaceContext } from "../../foundations/surface.context";
import * as styles from "./Menu.css";
import type { MenuProps } from "./Menu.props";
import { MenuItem } from "./MenuItem";
import { MenuSeparator } from "./MenuSeparator";

/**
 * A list of actions under the button that opens it, the library's Button passed as trigger. React Aria keeps that
 * button pressed while the menu is open.
 */
export const Menu = ({ trigger, children, ref, ...data }: MenuProps) => (
  <MenuTrigger>
    {trigger}

    <Popover
      className={styles.root}
      placement="bottom end"
      offset={0}
    >
      <SurfaceContext value="light">
        <AriaMenu
          {...data}
          ref={ref}
          className={styles.list}
        >
          {children}
        </AriaMenu>
      </SurfaceContext>
    </Popover>
  </MenuTrigger>
);

Menu.Item = MenuItem;
Menu.Separator = MenuSeparator;
