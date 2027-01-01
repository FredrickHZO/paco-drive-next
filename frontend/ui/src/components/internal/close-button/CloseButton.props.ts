import type { Surface } from "../../../foundations/props";

export interface CloseButtonProps {
  /** The tooltip, and the button's name. */
  label: string;
  surface: Surface;
  onPress: () => void;
}
