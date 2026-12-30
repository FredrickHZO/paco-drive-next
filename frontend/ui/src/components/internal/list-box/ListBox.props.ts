// One entry of a list to choose from.
export type ListOption = {
  value: string;
  label: string;
  isDisabled?: boolean;
};

export type ListBoxProps = {
  options: ListOption[];
};
