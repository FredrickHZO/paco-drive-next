import type { ReactNode } from "react";
import type { HeadingLevelEnum, HeadingSizeEnum } from "./Heading.enums";

export type HeadingProps = {
  level: HeadingLevelEnum;
  // Follows the level when left out (SIZE_BY_LEVEL in Heading.tsx).
  size?: HeadingSizeEnum;
  children: ReactNode;
};
