import { recipe } from "@vanilla-extract/recipes";
import { listReset, spaceGap } from "../../foundations/layout.css";
import { breakpointVars, responsiveStyle } from "../../foundations/responsive.css";
import { vars } from "../../foundations/theme.css";

/** The column count at each breakpoint. */
export const columnsVars = breakpointVars();

// minmax(0, …): a column never grows past its share to fit a long text.
const equalColumns = (count: string) => ({
  gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
});

export const root = recipe({
  base: {
    ...responsiveStyle(columnsVars, equalColumns),
    ...listReset,
    display: "grid",
  },
  variants: {
    gap: {
      ...spaceGap,
      hairline: { gap: vars.border.width },
    },
  },
});
