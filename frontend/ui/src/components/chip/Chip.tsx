import { ToggleButton } from "react-aria-components";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import * as styles from "./Chip.css";
import type { ChipProps } from "./Chip.props";

/** A choice the person turns on and off, such as a filter. */
export const Chip = ({ color = "accent", isTruncated = true, children, ...props }: ChipProps) => (
  <ToggleButton
    {...props}
    className={styles.root({ color })}
  >
    <span className={styles.tick}>
      <Icon name="check" />
    </span>

    <span className={styles.label}>
      <OverflowText isTruncated={isTruncated}>
        {children}
      </OverflowText>
    </span>
  </ToggleButton>
);
