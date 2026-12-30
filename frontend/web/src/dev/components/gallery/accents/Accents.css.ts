import { style, styleVariants } from "@vanilla-extract/css";
import { ACCENTS, AccentEnum, vars } from "@paco/ui";
import { swatch } from "../colours/Colours.css";

// One swatch per role of an accent.
const roleFills = (accent: AccentEnum) => styleVariants(ACCENTS[accent], (colour) => [swatch, { background: colour }]);

// Equal columns that share the page width, so the table never pushes a phone screen sideways.
export const table = style({
  width: "100%",
  tableLayout: "fixed",
  borderCollapse: "collapse",
});

export const cell = style({
  padding: vars.space["02"],
  textAlign: "left",
});

export const fill = {
  [AccentEnum.Evergreen]: roleFills(AccentEnum.Evergreen),
  [AccentEnum.Persimmon]: roleFills(AccentEnum.Persimmon),
  [AccentEnum.Rust]: roleFills(AccentEnum.Rust),
  [AccentEnum.Plum]: roleFills(AccentEnum.Plum),
  [AccentEnum.Petrol]: roleFills(AccentEnum.Petrol),
  [AccentEnum.Moss]: roleFills(AccentEnum.Moss),
};
