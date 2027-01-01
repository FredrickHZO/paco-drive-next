import type { ReactNode } from "react";

export interface TooltipProps {
  label: string;
  /** A disabled control has no tooltip. */
  isDisabled?: boolean;
  /**
   * As wide as the room it is given and able to shrink below its text, for a text cut with an ellipsis; as wide as
   * the control otherwise. Off by default.
   */
  isFilling?: boolean;
  /** On touch screens a tap opens it and a tap anywhere closes it, for a text no control holds. Off by default. */
  opensOnTap?: boolean;
  /** The control the tooltip names: a button, a radio segment, any control, or a cut text. */
  children: ReactNode;
}
