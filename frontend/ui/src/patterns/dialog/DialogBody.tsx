import * as styles from "./DialogBody.css";
import type { DialogBodyProps } from "./DialogBody.props";

export const DialogBody = ({ children }: DialogBodyProps) => (
  <div className={styles.root}>
    {children}
  </div>
);
