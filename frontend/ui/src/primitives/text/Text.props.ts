import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

/** Plex Mono for "number": every number a person compares, such as sizes, percentages, codes. */
export type TextSize = "body" | "body-compact" | "body-large" | "label" | "number";

/** The role of the text, which sets its color. */
export type TextTone = "primary" | "secondary" | "helper" | "error" | "disabled";

/** The element the text renders as. */
export type TextElement = "p" | "span";

export interface TextProps extends DataAttributes {
  /** "body" by default. */
  size?: TextSize;
  /** "primary" by default. */
  tone?: TextTone;
  /** "p" by default. */
  as?: TextElement;
  /** One line, cut with an ellipsis; the whole text shows on hover when it is plain text. Off by default. */
  isTruncated?: boolean;
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}
