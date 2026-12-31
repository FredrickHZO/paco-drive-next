import type { ReactNode } from "react";
import type { Space } from "../../foundations/space";

export type StackProps = {
  // The space between children, from the spacing scale. Required: whoever lays out the page chooses it.
  gap: Space;
  children: ReactNode;
};
