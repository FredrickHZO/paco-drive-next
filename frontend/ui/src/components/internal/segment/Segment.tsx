import { Radio } from "react-aria-components";
import { Icon } from "../../../primitives/icon/Icon";
import { Tooltip } from "../tooltip/Tooltip";
import * as styles from "./Segment.css";
import type { SegmentProps } from "./Segment.props";

// One segment of a segmented control: its text, or its icon alone with the name as a tooltip.
export const Segment = ({ option, isDisabled }: SegmentProps) => {
  if (option.icon === undefined) {
    return (
      <Radio
        value={option.value}
        className={styles.root}
      >
        {option.label}
      </Radio>
    );
  }

  return (
    <Tooltip
      label={option.label}
      isDisabled={isDisabled}
    >
      <Radio
        value={option.value}
        aria-label={option.label}
        className={styles.root}
      >
        <Icon name={option.icon} />
      </Radio>
    </Tooltip>
  );
};
