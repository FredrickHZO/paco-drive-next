import * as styles from "./Tag.css";
import type { TagProps } from "./Tag.props";

/** A colored label, nothing to press: a status, a fact, a count. */
export const Tag = ({ color = "gray", children, ref, ...data }: TagProps) => (
  <span
    {...data}
    ref={ref}
    className={styles.root({ color })}
  >
    <span className={styles.text}>
      {children}
    </span>
  </span>
);
