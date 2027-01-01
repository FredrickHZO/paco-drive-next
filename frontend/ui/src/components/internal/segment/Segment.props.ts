import type { SegmentedOption } from "../../segmented-control/SegmentedControl.props";

export interface SegmentProps {
  option: SegmentedOption;
  /** The group's: a disabled icon segment has no tooltip. */
  isDisabled: boolean;
}
