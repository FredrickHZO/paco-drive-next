// One entry of a list to choose from.
export type ListOption = {
  value: string;
  label: string;
  isDisabled?: boolean;
};

export type ListBoxProps = {
  options: ListOption[];
  // Several choices: a checkbox before each item instead of the bold text and the tick.
  isMultiple?: boolean;
};
