import { recipe } from "@vanilla-extract/recipes";
import { media } from "../../foundations/breakpoints";
import { vars } from "../../foundations/theme.css";
import { sideColumnVar } from "./AppFrame.css";

/**
 * Below lg, a band on the lightest gray under the header, edge to edge like it, its content within the page's
 * margins, shown while the menu is open. From lg, a column as tall as the screen under the header, held while the
 * content scrolls, so what sits at its bottom stays in view.
 */
export const root = recipe({
  base: {
    gridColumn: "full-start / full-end",
    gridRow: 2,
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    paddingBlock: vars.space["05"],
    paddingInline: vars.space["05"],
    background: vars.color.layer01,
    "@media": {
      [media.md]: {
        paddingInline: vars.space["07"],
      },
      [media.lg]: {
        gridColumn: sideColumnVar,
        position: "sticky",
        top: vars.size.header,
        alignSelf: "start",
        height: `calc(100dvh - ${vars.size.header})`,
        paddingBlock: vars.space["06"],
        paddingInline: 0,
        overflowY: "auto",
        background: "transparent",
      },
    },
  },
  variants: {
    isMenuOpen: {
      true: {},
      false: {
        "@media": {
          [media.belowLg]: { display: "none" },
        },
      },
    },
  },
});
