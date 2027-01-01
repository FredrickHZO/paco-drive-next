import { useContext } from "react";
import { Link } from "react-aria-components";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import { AppFrameContext } from "../app-frame/AppFrame.context";
import * as styles from "./SideNavItem.css";
import type { SideNavItemProps } from "./SideNavItem.props";

/** One item of the list; the whole 36px row is the link. Choosing it closes the side column where it is a menu. */
export const SideNavItem = ({
  children,
  href,
  icon,
  isCurrent = false,
  isTruncated = true,
  detail,
  hasAlert = false,
  ref,
  ...data
}: SideNavItemProps) => {
  const frame = useContext(AppFrameContext);

  return (
    <li className={styles.item}>
      <Link
        {...data}
        ref={ref}
        href={href}
        onPress={frame?.closeMenu}
        className={styles.link({ isCurrent })}
      >
        {icon !== undefined &&
          <Icon name={icon} />
        }

        <span className={styles.label}>
          <OverflowText isTruncated={isTruncated}>
            {children}
          </OverflowText>
        </span>

        {detail !== undefined &&
          <span className={styles.detail}>
            {detail}
          </span>
        }

        {hasAlert &&
          <span className={styles.alert} />
        }
      </Link>
    </li>
  );
};
