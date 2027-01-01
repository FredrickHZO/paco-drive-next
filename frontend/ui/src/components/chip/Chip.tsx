import { ToggleButton } from "react-aria-components";
import { Icon } from "../../primitives/icon/Icon";
import * as styles from "./Chip.css";
import type { ChipProps } from "./Chip.props";

/** A choice the person turns on and off, such as a filter. */
export const Chip = ({ color = "accent", children, ...props }: ChipProps) => (
  <ToggleButton
    {...props}
    className={styles.root({ color })}
  >
    <span className={styles.tick}>
      <Icon name="check" />
    </span>

    <span className={styles.label}>
      {children}
    </span>
  </ToggleButton>
);
