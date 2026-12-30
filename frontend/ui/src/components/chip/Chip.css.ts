import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { colourStyle } from "../../foundations/colour.css";
import { ColourEnum } from "../../foundations/colour.enums";
import { colourTransition, disabledCursor } from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

// A 24px pill that toggles as a whole. Off it is gray whatever its colour; on it shows its colour and a tick, so on
// never relies on colour alone.
export const root = recipe({
  base: {
    ...type.label01,
    ...colourTransition,
    display: "inline-flex",
    alignItems: "center",
    gap: vars.space["02"],
    height: vars.space["06"],
    paddingInline: vars.space["03"],
    border: 0,
    borderRadius: vars.radius.pill,
    background: vars.color.layerAccent01,
    color: vars.color.text.primary,
    // Never wider than its column: a long label is cut with an ellipsis.
    maxWidth: "100%",
    cursor: "pointer",
    selectors: {
      "&[data-hovered]": { background: vars.color.layerActive01 },
      "&[data-pressed]": { background: vars.color.chipPressed },
      "&[data-selected]": { paddingLeft: vars.space["02"] },
      // A chosen chip keeps its colour under the pointer, one step darker.
      "&[data-selected][data-hovered]": {
        backgroundImage: `linear-gradient(${vars.color.hoverVeil}, ${vars.color.hoverVeil})`,
      },
      // Outside the pill with a white gap, as in Carbon; an outline, so a colour's own inset ring never hides it.
      "&[data-focus-visible]": {
        outline: `${vars.border.focusWidth} solid ${vars.color.state.focus}`,
        outlineOffset: vars.border.width,
      },
      "&[data-disabled]": {
        ...disabledCursor,
        background: vars.color.layer01,
        color: vars.color.state.disabledText,
      },
    },
  },
  variants: {
    colour: {
      [ColourEnum.Gray]: { selectors: { "&[data-selected]:not([data-disabled])": colourStyle[ColourEnum.Gray] } },
      [ColourEnum.Accent]: { selectors: { "&[data-selected]:not([data-disabled])": colourStyle[ColourEnum.Accent] } },
      [ColourEnum.Green]: { selectors: { "&[data-selected]:not([data-disabled])": colourStyle[ColourEnum.Green] } },
      [ColourEnum.Yellow]: { selectors: { "&[data-selected]:not([data-disabled])": colourStyle[ColourEnum.Yellow] } },
      [ColourEnum.Red]: { selectors: { "&[data-selected]:not([data-disabled])": colourStyle[ColourEnum.Red] } },
      [ColourEnum.Cyan]: { selectors: { "&[data-selected]:not([data-disabled])": colourStyle[ColourEnum.Cyan] } },
      [ColourEnum.Ink]: { selectors: { "&[data-selected]:not([data-disabled])": colourStyle[ColourEnum.Ink] } },
    },
  },
});

export const tick = style({
  display: "none",
  selectors: {
    [`${root.classNames.base}[data-selected] &`]: { display: "flex" },
  },
});

export const label = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});
