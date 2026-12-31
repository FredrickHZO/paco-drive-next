import { recipe } from "@vanilla-extract/recipes";

export const root = recipe({
  variants: {
    isGrowing: {
      true: {
        flex: 1,
        // Its content may shrink both ways: below its width in a row, below its height in a column, where it scrolls.
        minWidth: 0,
        minHeight: 0,
      },
    },
  },
});
