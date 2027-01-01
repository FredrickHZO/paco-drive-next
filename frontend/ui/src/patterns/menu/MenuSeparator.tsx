import { Separator } from "react-aria-components";
import * as styles from "./MenuSeparator.css";
import type { MenuSeparatorProps } from "./MenuSeparator.props";

/** A line between two groups of items. */
export const MenuSeparator = ({ ref, ...data }: MenuSeparatorProps) => (
  <Separator
    {...data}
    ref={ref}
    className={styles.root}
  />
);
