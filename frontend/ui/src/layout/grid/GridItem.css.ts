import { style } from "@vanilla-extract/css";
import { breakpointVars, responsiveStyle } from "../../foundations/responsive.css";

/** The cell's grid-column at each breakpoint, such as "span 3" or "1 / -1". */
export const spanVars = breakpointVars();

const column = (gridColumn: string) => ({
  gridColumn,
});

export const root = style(responsiveStyle(spanVars, column));
