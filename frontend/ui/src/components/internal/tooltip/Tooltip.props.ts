import type { ReactNode } from "react";

export interface TooltipProps {
  label: string;
  /** A disabled control has no tooltip. */
  isDisabled?: boolean;
  /** The control the tooltip names: a button, a radio segment, any control. */
  children: ReactNode;
}
