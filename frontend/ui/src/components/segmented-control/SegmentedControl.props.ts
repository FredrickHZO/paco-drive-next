import type { RadioGroupProps as AriaRadioGroupProps } from "react-aria-components";
import type { IconNameEnum } from "../../primitives/icon/Icon.enums";

// The React Aria props this control offers; add a name here when a new one is needed.
type AriaPickedSegmentedControlProps = Pick<
  AriaRadioGroupProps,
  "value" | "defaultValue" | "onChange" | "name" | "isDisabled" | "isReadOnly"
>;

// One segment: text, or an icon alone whose label then shows as a tooltip.
export type SegmentedOption = {
  value: string;
  label: string;
  icon?: IconNameEnum;
};

export type SegmentedControlProps = AriaPickedSegmentedControlProps & {
  label?: string;
  helpText?: string;
  // Two to four.
  options: SegmentedOption[];
};
