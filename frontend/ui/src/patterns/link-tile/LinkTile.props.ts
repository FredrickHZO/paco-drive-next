import type { DragEvent, Ref } from "react";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";
import type { IconName } from "../../primitives/icon/Icon.props";

/** "compact" is a 64px row; "large" a 144px block with its icon above the text. */
export type LinkTileSize = "compact" | "large";

export interface LinkTileProps extends DataAttributes {
  /**
   * Where the tile leads: the whole tile is the link, so nothing pressable goes inside it. It moves the app as the
   * LinkProvider around it says, or loads the page without one.
   */
  href: string;
  icon: IconName;
  /** The tile's name. */
  label: LabelText;
  /** A short line under the name, such as what the place holds. */
  description?: LabelText;
  /** "compact" by default. */
  size?: LinkTileSize;
  /** Wrap or cut, as Truncation says. Cut by default, for the name and the line under it. */
  isTruncated?: Truncation;
  /**
   * The highlight fill and a 2px accent ring, with the name in bold, such as while something is dragged over it; the
   * app decides when. Off by default.
   */
  isHighlighted?: boolean;
  /** A 3px bar along the bottom edge, from 0 to 100, for something running in that place. None by default. */
  progress?: number;
  /** Something dragged enters the tile; what a drag means is the app's. */
  onDragEnter?: (event: DragEvent<HTMLElement>) => void;
  /** Something dragged moves over the tile; to accept a drop, call event.preventDefault() here. */
  onDragOver?: (event: DragEvent<HTMLElement>) => void;
  /** Something dragged leaves the tile. */
  onDragLeave?: (event: DragEvent<HTMLElement>) => void;
  /** Something dragged is dropped on the tile. */
  onDrop?: (event: DragEvent<HTMLElement>) => void;
  /** The link; the data-* attributes go there too. */
  ref?: Ref<HTMLAnchorElement>;
}
