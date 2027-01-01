import type { Ref } from "react";
import type { Color } from "../../foundations/color";
import type { DataAttributes, Truncation } from "../../foundations/props";

/** One choice the person made, shown as a removable chip. The caller's objects may carry anything else besides. */
export interface ChipGroupOption {
  value: string;
  label: string;
  /** "gray" by default. */
  color?: Color;
  isDisabled?: boolean;
}

export interface ChipGroupProps<T extends ChipGroupOption> extends DataAttributes {
  /** Names the group for whoever reads it; shown above the chips when given. */
  label?: string;
  /** Wrap or cut, as Truncation says. Cut by default, for the chips; the group's label wraps. */
  isTruncated?: Truncation;
  /** The chosen objects, held by the caller. Leave it out to let the group hold its own list, from defaultValue. */
  value?: T[];
  /** Empty by default. */
  defaultValue?: T[];
  /** Called with the list left after a removal, the caller's own objects. */
  onChange?: (value: T[]) => void;
  ref?: Ref<HTMLDivElement>;
}
