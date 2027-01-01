import type { LabelText, Surface } from "../../../foundations/props";

/** One action of a message, shown as a link after its text. */
export interface ActionLink {
  label: LabelText;
  onPress: () => void;
}

export interface ActionLinksProps {
  actions: ActionLink[];
  surface: Surface;
}
