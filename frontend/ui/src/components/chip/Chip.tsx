import { ToggleButton } from "react-aria-components";
import { ColourEnum } from "../../foundations/colour.enums";
import { IconNameEnum } from "../../primitives/icon/Icon.enums";
import { Icon } from "../../primitives/icon/Icon";
import * as styles from "./Chip.css";
import type { ChipProps } from "./Chip.props";

// A choice the person turns on and off, such as a filter.
export const Chip = ({ colour = ColourEnum.Accent, children, ...props }: ChipProps) => (
  <ToggleButton
    {...props}
    className={styles.root({ colour })}
  >
    <span className={styles.tick}>
      <Icon name={IconNameEnum.Check} />
    </span>

    <span className={styles.label}>
      {children}
    </span>
  </ToggleButton>
);
