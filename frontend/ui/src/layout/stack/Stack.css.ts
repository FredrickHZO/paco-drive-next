import { recipe } from "@vanilla-extract/recipes";
import { vars } from "../../foundations/theme.css";

export const root = recipe({
  base: {
    display: "flex",
    flexDirection: "column",
  },
  variants: {
    gap: {
      1: { gap: vars.space["01"] },
      2: { gap: vars.space["02"] },
      3: { gap: vars.space["03"] },
      4: { gap: vars.space["04"] },
      5: { gap: vars.space["05"] },
      6: { gap: vars.space["06"] },
      7: { gap: vars.space["07"] },
      8: { gap: vars.space["08"] },
      9: { gap: vars.space["09"] },
      10: { gap: vars.space["10"] },
      11: { gap: vars.space["11"] },
      12: { gap: vars.space["12"] },
    },
  },
});
