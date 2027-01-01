import * as styles from "./SideNav.css";
import type { SideNavProps } from "./SideNav.props";
import { SideNavItem } from "./SideNavItem";

/** A plain list of the app's pages, and what sits at the bottom of the column. */
export const SideNav = ({ children, footer, ref, ...data }: SideNavProps) => (
  <nav
    {...data}
    ref={ref}
    className={styles.root}
  >
    <ul className={styles.list}>
      {children}
    </ul>

    {footer !== undefined &&
      <div className={styles.footer}>
        {footer}
      </div>
    }
  </nav>
);

SideNav.Item = SideNavItem;
