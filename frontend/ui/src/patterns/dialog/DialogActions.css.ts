import { style } from "@vanilla-extract/css";

/** The buttons share the bottom edge equally. */
export const root = style({
  display: "grid",
  gridAutoFlow: "column",
  // Equal even when a label is long: it wraps instead of widening its column.
  gridAutoColumns: "minmax(0, 1fr)",
});
