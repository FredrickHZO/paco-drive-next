import type { RadioGroupProps as AriaRadioGroupProps } from "react-aria-components";

// The React Aria props this picker offers; add a name here when a new one is needed.
type AriaPickedSwatchPickerProps = Pick<
  AriaRadioGroupProps,
  "value" | "defaultValue" | "onChange" | "name" | "isDisabled" | "isReadOnly"
>;

// One colour to choose: its name and the two colours its swatch shows, any CSS colour.
export type SwatchOption = {
  value: string;
  label: string;
  colour: string;
  highlight: string;
};

export type SwatchPickerProps = AriaPickedSwatchPickerProps & {
  label?: string;
  helpText?: string;
  options: SwatchOption[];
};
