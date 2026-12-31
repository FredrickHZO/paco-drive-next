import * as styles from "./DialogActions.css";
import type { DialogActionsProps } from "./DialogActions.props";

export const DialogActions = ({ children }: DialogActionsProps) => (
  <div className={styles.root}>
    {children}
  </div>
);
