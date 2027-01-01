import { style } from "@vanilla-extract/css";
import { breakpointVars, responsiveStyle } from "../../../foundations/responsive.css";

/** At each breakpoint: "nowrap" cut, "normal" wrapping. */
export const whiteSpaceVars = breakpointVars();
/** At each breakpoint: a block cut, so the ellipsis has a width to end at; inline wrapping, so what follows flows. */
export const textDisplayVars = breakpointVars();
/** At each breakpoint: a row cut, so what follows keeps its place beside the ellipsis; a block wrapping. */
export const rowDisplayVars = breakpointVars();
/** At each breakpoint, for what follows: "pre" cut, one line that keeps its leading space; "normal" wrapping. */
export const afterWhiteSpaceVars = breakpointVars();

const whiteSpace = (value: string) => ({
  whiteSpace: value,
});

const display = (value: string) => ({
  display: value,
});

/** The text and what follows it. */
export const row = style({
  ...responsiveStyle(rowDisplayVars, display),
  minWidth: 0,
});

/**
 * Wrapping, a long word breaks too; on one line, the ellipsis ends what does not fit. The ellipsis and the hidden
 * overflow change nothing while it wraps.
 */
export const text = style([
  responsiveStyle(whiteSpaceVars, whiteSpace),
  responsiveStyle(textDisplayVars, display),
  {
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    overflowWrap: "anywhere",
    selectors: {
      // Alone in its row it takes the whole of it, so the text follows the alignment around it, such as a cell's.
      "&:only-child": { flexGrow: 1 },
    },
  },
]);

/**
 * What follows the text, such as a field's mark, never shrinks: cut, its own leading space parts it from the ellipsis;
 * empty, it takes no room.
 */
export const after = style([
  responsiveStyle(afterWhiteSpaceVars, whiteSpace),
  {
    flexShrink: 0,
    selectors: {
      "&:empty": { display: "none" },
    },
  },
]);
