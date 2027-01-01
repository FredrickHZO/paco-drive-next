import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { media } from "../../foundations/breakpoints";
import { vars } from "../../foundations/theme.css";

/** The second column, across the three text rows, at their bottom, 24px from the text. */
export const root = style({
  gridColumn: 2,
  marginInlineStart: vars.space["06"],
  gridRow: "1 / -1",
  alignSelf: "end",
  display: "flex",
});

const buttons = {
  display: "flex",
  alignItems: "center",
  gap: vars.space["03"],
};

export const full = recipe({
  base: buttons,
  variants: {
    hasCompact: {
      true: {
        "@media": {
          [media.belowMd]: { display: "none" },
        },
      },
      false: {},
    },
  },
});

export const compact = style({
  ...buttons,
  "@media": {
    [media.md]: { display: "none" },
  },
});
