import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

/** The side column's width from lg, in columns of the page grid. */
export type AppFrameSideColumns = 2 | 3 | 4 | 5 | 6;

interface CommonAppFrameProps extends DataAttributes {
  /** How many of the 16 columns the side column takes from lg; the content takes the rest. 3 by default. */
  sideColumns?: AppFrameSideColumns;
  /** AppFrame.Header, AppFrame.Side if the app has one, and AppFrame.Content. */
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

/** The menu's state held by the frame, which still reports each change. */
interface OwnMenuAppFrameProps extends CommonAppFrameProps {
  isMenuOpen?: never;
  /** Called with the menu's new state: the menu button flips it, choosing an item in the side column closes it. */
  onMenuOpenChange?: (isOpen: boolean) => void;
}

/** The menu's state held by the caller: both go together. */
interface HeldMenuAppFrameProps extends CommonAppFrameProps {
  /**
   * Whether the side column is open as a menu, below lg, such as to close it whenever the app shows something new,
   * however it got there.
   */
  isMenuOpen: boolean;
  onMenuOpenChange: (isOpen: boolean) => void;
}

export type AppFrameProps = OwnMenuAppFrameProps | HeldMenuAppFrameProps;
