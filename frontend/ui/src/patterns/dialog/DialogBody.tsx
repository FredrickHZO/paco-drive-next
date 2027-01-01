import * as styles from "./DialogBody.css";
import type { DialogBodyProps } from "./DialogBody.props";

export const DialogBody = ({ children, ref, ...data }: DialogBodyProps) => (
  <div
    {...data}
    ref={ref}
    className={styles.root}
  >
    {children}
  </div>
);
