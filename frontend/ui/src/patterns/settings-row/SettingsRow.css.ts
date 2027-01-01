import { style } from "@vanilla-extract/css";
import { media } from "../../foundations/breakpoints";
import { vars } from "../../foundations/theme.css";

/**
 * 24px above and below. On phones one column, the text above the controls, 16px apart; on tablets a narrower text
 * beside the controls; from lg the two halves.
 */
export const root = style({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: vars.space["05"],
  paddingBlock: vars.space["06"],
  selectors: {
    "& + &": {
      borderTop: `${vars.border.width} solid ${vars.color.borderSubtle01}`,
    },
  },
  "@media": {
    [media.md]: {
      gridTemplateColumns: "minmax(0, 1fr) minmax(0, 2fr)",
      columnGap: vars.space["06"],
    },
    [media.lg]: {
      gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
      columnGap: vars.space["07"],
    },
  },
});
