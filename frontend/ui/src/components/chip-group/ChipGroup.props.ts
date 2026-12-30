import type { ColourEnum } from "../../foundations/colour.enums";

// One choice the person made, shown as a removable chip.
export type ChipGroupItem = {
  value: string;
  label: string;
  colour?: ColourEnum;
  isDisabled?: boolean;
};

export type ChipGroupProps = {
  // Names the group for whoever reads it; shown above the chips when given.
  label?: string;
  chips: ChipGroupItem[];
  // Called with the values to remove; the caller takes them out of its list.
  onRemove: (values: string[]) => void;
};
