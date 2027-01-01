import { style } from "@vanilla-extract/css";

// Above the page that scrolls under it, within the frame; the frame is isolated, so dialogs, menus and toasts, which
// open at the end of the document, stay above the header.
const ABOVE_THE_PAGE = 1;

/** Edge to edge, held at the top of the screen. */
export const root = style({
  gridColumn: "full-start / full-end",
  gridRow: 1,
  position: "sticky",
  top: 0,
  zIndex: ABOVE_THE_PAGE,
});
