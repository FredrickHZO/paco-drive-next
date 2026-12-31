import { MenuItem as AriaMenuItem } from "react-aria-components";
import { Icon } from "../../primitives/icon/Icon";
import * as styles from "./MenuItem.css";
import type { MenuItemProps } from "./MenuItem.props";

// One action: an optional icon, the text, an optional shortcut. Choosing it runs onAction and closes the menu.
export const MenuItem = ({ children, icon, shortcut, isDanger = false, ...props }: MenuItemProps) => (
  <AriaMenuItem
    textValue={children}
    onAction={props.onAction}
    isDisabled={props.isDisabled}
    className={styles.root({ isDanger })}
  >
    {icon !== undefined &&
      <span className={styles.icon}>
        <Icon name={icon} />
      </span>
    }

    <span className={styles.label}>
      {children}
    </span>

    {shortcut !== undefined &&
      <span className={styles.shortcut}>
        {shortcut}
      </span>
    }
  </AriaMenuItem>
);
