import * as styles from "./DialogActions.css";
import type { DialogActionsProps } from "./DialogActions.props";

export const DialogActions = ({ children, ref, ...data }: DialogActionsProps) => (
  <div
    {...data}
    ref={ref}
    className={styles.root}
  >
    {children}
  </div>
);
