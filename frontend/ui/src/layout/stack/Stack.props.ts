import type { ReactNode } from "react";
import type { SpaceEnum } from "../../foundations/space.enums";

export type StackProps = {
  // The space between children, from the spacing scale. Required: whoever lays out the page chooses it.
  gap: SpaceEnum;
  children: ReactNode;
};
