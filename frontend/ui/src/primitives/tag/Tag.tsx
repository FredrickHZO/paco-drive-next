import { ColourEnum } from "../../foundations/colour.enums";
import * as styles from "./Tag.css";
import type { TagProps } from "./Tag.props";

// A coloured label, nothing to press: a status, a fact, a count.
export const Tag = ({ colour = ColourEnum.Gray, children }: TagProps) => (
  <span className={styles.root({ colour })}>
    <span className={styles.text}>
      {children}
    </span>
  </span>
);
