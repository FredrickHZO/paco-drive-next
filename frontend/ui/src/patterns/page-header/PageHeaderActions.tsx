import * as styles from "./PageHeaderActions.css";
import type { PageHeaderActionsProps } from "./PageHeaderActions.props";

/** The page's actions on the right, level with the bottom of the text; below md, the compact version when given. */
export const PageHeaderActions = ({ children, compact, ref, ...data }: PageHeaderActionsProps) => (
  <div
    {...data}
    ref={ref}
    className={styles.root}
  >
    <div className={styles.full({ hasCompact: compact !== undefined })}>
      {children}
    </div>

    {compact !== undefined &&
      <div className={styles.compact}>
        {compact}
      </div>
    }
  </div>
);
