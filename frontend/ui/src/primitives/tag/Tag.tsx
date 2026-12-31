import * as styles from "./Tag.css";
import type { TagProps } from "./Tag.props";

// A coloured label, nothing to press: a status, a fact, a count.
export const Tag = ({ color = "gray", children }: TagProps) => (
  <span className={styles.root({ color })}>
    <span className={styles.text}>
      {children}
    </span>
  </span>
);
