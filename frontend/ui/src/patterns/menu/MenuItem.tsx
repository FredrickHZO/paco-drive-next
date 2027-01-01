import { MenuItem as AriaMenuItem } from "react-aria-components";
import { plainText } from "../../foundations/props";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import * as styles from "./MenuItem.css";
import type { MenuItemProps } from "./MenuItem.props";

/** One action: an optional icon, the text, an optional shortcut. Choosing it runs onAction and closes the menu. */
export const MenuItem = ({
  children,
  icon,
  shortcut,
  kind = "default",
  isTruncated = false,
  ref,
  ...props
}: MenuItemProps) => (
  <AriaMenuItem
    {...props}
    ref={ref}
    textValue={plainText(children)}
    className={styles.root({ kind })}
  >
    {icon !== undefined &&
      <span className={styles.icon}>
        <Icon name={icon} />
      </span>
    }

    <span className={styles.label}>
      <OverflowText isTruncated={isTruncated}>
        {children}
      </OverflowText>
    </span>

    {shortcut !== undefined &&
      <span className={styles.shortcut}>
        {shortcut}
      </span>
    }
  </AriaMenuItem>
);
