import { Radio } from "react-aria-components";
import { Icon } from "../../../primitives/icon/Icon";
import { OverflowText } from "../../../primitives/internal/overflow-text/OverflowText";
import { Tooltip } from "../../../primitives/internal/tooltip/Tooltip";
import * as styles from "./Segment.css";
import type { SegmentProps } from "./Segment.props";

/** One segment of a segmented control: its text, or its icon alone with the name as a tooltip. */
export const Segment = ({ option, isDisabled, isTruncated }: SegmentProps) => {
  const isOptionDisabled = isDisabled || option.isDisabled === true;

  if (option.icon === undefined) {
    return (
      <Radio
        value={option.value}
        isDisabled={option.isDisabled}
        className={styles.root}
      >
        <OverflowText isTruncated={isTruncated}>
          {option.label}
        </OverflowText>
      </Radio>
    );
  }

  return (
    <Tooltip
      label={option.label}
      isDisabled={isOptionDisabled}
    >
      <Radio
        value={option.value}
        isDisabled={option.isDisabled}
        aria-label={option.label}
        className={styles.root}
      >
        <Icon name={option.icon} />
      </Radio>
    </Tooltip>
  );
};
