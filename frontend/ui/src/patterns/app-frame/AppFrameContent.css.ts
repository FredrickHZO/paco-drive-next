import { style } from "@vanilla-extract/css";
import { media } from "../../foundations/breakpoints";
import { vars } from "../../foundations/theme.css";
import { contentColumnVar } from "./AppFrame.css";

/**
 * Under the side column below lg, beside it from lg in the columns it leaves; all 16 in a frame without one.
 * 24px from the header to the first text, as DESIGN.md puts the content's top; 64px of room at the bottom.
 */
export const root = style({
  // A column as tall as the screen under the header, so what is pushed to its end (a save bar) sits at the bottom.
  display: "flex",
  flexDirection: "column",
  gridColumn: "page-start / page-end",
  gridRow: 3,
  minWidth: 0,
  paddingTop: vars.space["06"],
  paddingBottom: vars.space["10"],
  "@media": {
    [media.lg]: {
      gridRow: 2,
      gridColumn: contentColumnVar,
    },
  },
});
