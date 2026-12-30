import { RadioGroup } from "react-aria-components";
import { FieldLabel } from "../internal/field-label/FieldLabel";
import { FieldMessages } from "../internal/field-messages/FieldMessages";
import { Segment } from "../internal/segment/Segment";
import * as styles from "./SegmentedControl.css";
import type { SegmentedControlProps } from "./SegmentedControl.props";

// One choice out of two to four. A radio group underneath, so the arrow keys move the choice.
export const SegmentedControl = ({ label, helpText, options, ...props }: SegmentedControlProps) => (
  <RadioGroup
    {...props}
    orientation="horizontal"
    className={styles.root}
  >
    {label !== undefined &&
      <FieldLabel
        label={label}
        marking="none"
      />
    }

    <div className={styles.segments}>
      {options.map((option) =>
        <Segment
          key={option.value}
          option={option}
          isDisabled={props.isDisabled ?? false}
        />
      )}
    </div>

    <FieldMessages helpText={helpText} />
  </RadioGroup>
);
