import type { ReactNode, Ref } from "react";
import type { DataAttributes, Surface } from "../../foundations/props";

/** Plex Mono for "number": every number a person compares, such as amounts, percentages, codes. */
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
  /**
   * What the text sits on. On "dark", such as the header's bar, primary is gray 10 and secondary and helper gray 30;
   * error and disabled are for light surfaces. By default the surface around it: "dark" inside an AppHeader, "light"
   * elsewhere.
   */
  surface?: Surface;
  /** "p" by default. */
  as?: TextElement;
  /** One line, cut with an ellipsis; the whole text shows on hover when it is plain text. Off by default. */
  isTruncated?: boolean;
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}
