import type { Ref } from "react";
import type { DataAttributes, LabelText, Surface } from "../../foundations/props";

/** "sm" a 4px bar, "md" an 8px one. */
export type ProgressBarSize = "sm" | "md";

export interface ProgressBarProps extends DataAttributes {
  /** How far it is, from 0 to 100. Leave it out while it cannot be told, with isIndeterminate. */
  value?: number;
  /** Running with no measure yet: a quarter of the track sweeps across. Off by default. */
  isIndeterminate?: boolean;
  /** What it measures, above the bar on the left. None by default. */
  label?: LabelText;
  /** The value as the app writes it, above the bar on the right, in Plex Mono, such as "34%". None by default. */
  valueText?: LabelText;
  /** "sm" by default. */
  size?: ProgressBarSize;
  /** The surface it sits on: "dark" white over the dark gray. By default the surface around it. */
  surface?: Surface;
  ref?: Ref<HTMLDivElement>;
}
