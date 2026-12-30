import type { TextColourEnum, TextElementEnum, TextSizeEnum } from "./Text.enums";

export type TextProps = {
  size?: TextSizeEnum;
  colour?: TextColourEnum;
  as?: TextElementEnum;
  // One line, cut with an ellipsis.
  truncate?: boolean;
  children: string;
};
