import type { SegmentedOption } from "../../segmented-control/SegmentedControl.props";

export type SegmentProps = {
  option: SegmentedOption;
  // The group's: a disabled icon segment has no tooltip.
  isDisabled: boolean;
};
