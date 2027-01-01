import type { Ref } from "react";
import type { DataAttributes, FieldProps, Truncation } from "../../foundations/props";
import type { IconName } from "../../primitives/icon/Icon.props";

/**
 * One segment: text, or an icon alone whose label then shows as a tooltip. The caller's objects may carry anything
 * else besides; the chosen one is recognised by its value. The chosen one should not be disabled.
 */
export interface SegmentedOption {
  value: string;
  label: string;
  icon?: IconName;
  isDisabled?: boolean;
}

export interface SegmentedControlProps<T extends SegmentedOption> extends FieldProps, DataAttributes {
  /** Two to four of the caller's objects, in this order. */
  options: T[];
  /**
   * The chosen option, held by the caller; null is none yet, and so is a value that is not among the options. Leave it
   * out to let the control hold its own.
   */
  value?: T | null;
  defaultValue?: T | null;
  /** The chosen option itself; once one is chosen, one always is. */
  onChange?: (option: T) => void;
  /** Off by default. */
  isReadOnly?: boolean;
  /** The group of segments; the data-* attributes go there too. */
  ref?: Ref<HTMLDivElement>;
}

/** @internal The props of Segment, a part of the SegmentedControl only. */
export interface SegmentProps {
  option: SegmentedOption;
  /** The control's choice, for a text segment. */
  isTruncated: Truncation;
  /** The group's: a disabled icon segment has no tooltip. */
  isDisabled: boolean;
}
