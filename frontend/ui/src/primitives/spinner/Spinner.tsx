import * as styles from "./Spinner.css";
import type { SpinnerProps } from "./Spinner.props";

export const Spinner = ({ ref, ...data }: SpinnerProps) => (
  <span
    {...data}
    ref={ref}
    className={styles.root}
    aria-hidden="true"
  />
);
