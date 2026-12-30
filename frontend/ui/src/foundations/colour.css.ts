import { styleVariants } from "@vanilla-extract/css";
import { ColourEnum } from "./colour.enums";
import { vars } from "./theme.css";

// The fill and text of each colour, shared by tags and chips. Every pair keeps 13:1 contrast or more. Accent is
// outlined on white, so it never reads as a success. Plain styles for a component to apply under a state, such as a
// chip that is on; classes for one that always shows its colour, such as a tag.
export const colourStyle = {
  [ColourEnum.Gray]: { backgroundColor: vars.color.layerAccent01, color: vars.color.text.primary },
  [ColourEnum.Accent]: {
    backgroundColor: vars.color.background,
    color: vars.color.text.primary,
    boxShadow: `inset 0 0 0 ${vars.border.width} ${vars.color.accent.interactive}`,
  },
  [ColourEnum.Green]: { backgroundColor: vars.color.notification.successBackground, color: vars.color.text.primary },
  [ColourEnum.Yellow]: { backgroundColor: vars.color.notification.warningBackground, color: vars.color.text.primary },
  [ColourEnum.Red]: { backgroundColor: vars.color.notification.errorBackground, color: vars.color.text.primary },
  [ColourEnum.Cyan]: { backgroundColor: vars.color.notification.infoBackground, color: vars.color.text.primary },
  [ColourEnum.Ink]: { backgroundColor: vars.color.text.primary, color: vars.color.text.onColor },
};

export const colourFill = styleVariants(colourStyle);

// The same classes as recipe variants, one per colour, for components that always show their colour.
export const colourVariants = {
  [ColourEnum.Gray]: colourFill[ColourEnum.Gray],
  [ColourEnum.Accent]: colourFill[ColourEnum.Accent],
  [ColourEnum.Green]: colourFill[ColourEnum.Green],
  [ColourEnum.Yellow]: colourFill[ColourEnum.Yellow],
  [ColourEnum.Red]: colourFill[ColourEnum.Red],
  [ColourEnum.Cyan]: colourFill[ColourEnum.Cyan],
  [ColourEnum.Ink]: colourFill[ColourEnum.Ink],
};
