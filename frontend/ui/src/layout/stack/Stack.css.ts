import { recipe } from "@vanilla-extract/recipes";
import { listReset, spaceGap } from "../../foundations/layout.css";

export const root = recipe({
  base: {
    ...listReset,
    display: "flex",
  },
  variants: {
    gap: spaceGap,
    direction: {
      column: { flexDirection: "column" },
      row: { flexDirection: "row" },
    },
    align: {
      start: { alignItems: "flex-start" },
      center: { alignItems: "center" },
      end: { alignItems: "flex-end" },
      stretch: { alignItems: "stretch" },
      baseline: { alignItems: "baseline" },
    },
    justify: {
      start: { justifyContent: "flex-start" },
      center: { justifyContent: "center" },
      end: { justifyContent: "flex-end" },
      between: { justifyContent: "space-between" },
    },
    isWrapping: {
      true: { flexWrap: "wrap" },
    },
  },
});
