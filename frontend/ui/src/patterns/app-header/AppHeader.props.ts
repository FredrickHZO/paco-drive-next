import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

/**
 * The dark bar, the header of an AppFrame: with a menu button below lg when the frame has a side column; a page with
 * no navigation is an AppFrame without one. Its places are props, since each holds at most one thing at a fixed
 * spot. The library's Buttons and Texts inside take the dark surface by themselves; the library has no field for a
 * dark surface yet, so a search field waits for one.
 */
export interface AppHeaderProps extends DataAttributes {
  /** The app's name or lockup, on the left: a Text (it turns light by itself) or the app's own mark. */
  brand: ReactNode;
  /** The search field, taking the room between the brand and the actions. */
  search?: ReactNode;
  /** On the right, such as a user menu. */
  actions?: ReactNode;
  /** Along the bottom edge, over the page, taking no room of its own: the app's own progress line, such as 4px tall. */
  progress?: ReactNode;
  ref?: Ref<HTMLElement>;
}
