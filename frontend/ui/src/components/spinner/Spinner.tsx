import * as styles from "./Spinner.css";

// Decorative: the control that waits (a pending button, the save bar) announces the waiting itself.
export const Spinner = () => (
  <span
    className={styles.root}
    aria-hidden="true"
  />
);
