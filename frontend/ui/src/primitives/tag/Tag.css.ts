import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { colourFill } from "../../foundations/colour.css";
import { ColourEnum } from "../../foundations/colour.enums";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

// A 24px pill in one of the shared colours.
export const root = recipe({
  base: {
    ...type.label01,
    display: "inline-flex",
    alignItems: "center",
    height: vars.space["06"],
    paddingInline: vars.space["03"],
    // Never wider than its column: a long text is cut with an ellipsis.
    maxWidth: "100%",
    borderRadius: vars.radius.pill,
  },
  variants: {
    colour: {
      [ColourEnum.Gray]: colourFill[ColourEnum.Gray],
      [ColourEnum.Accent]: colourFill[ColourEnum.Accent],
      [ColourEnum.Green]: colourFill[ColourEnum.Green],
      [ColourEnum.Yellow]: colourFill[ColourEnum.Yellow],
      [ColourEnum.Red]: colourFill[ColourEnum.Red],
      [ColourEnum.Cyan]: colourFill[ColourEnum.Cyan],
      [ColourEnum.Ink]: colourFill[ColourEnum.Ink],
    },
  },
});

export const text = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});
