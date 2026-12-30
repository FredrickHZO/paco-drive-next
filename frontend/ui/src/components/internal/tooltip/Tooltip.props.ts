import type { ReactNode } from "react";

export type TooltipProps = {
  label: string;
  // The control the tooltip names; it must be a React Aria focusable element, such as its Button.
  children: ReactNode;
};
