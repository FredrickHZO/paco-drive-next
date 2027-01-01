import type { Truncation } from "../../../foundations/props";
import type { SegmentedOption } from "../../segmented-control/SegmentedControl.props";

export interface SegmentProps {
  option: SegmentedOption;
  /** The control's choice, for a text segment. */
  isTruncated: Truncation;
  /** The group's: a disabled icon segment has no tooltip. */
  isDisabled: boolean;
}
