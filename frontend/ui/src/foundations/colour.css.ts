import { styleVariants } from "@vanilla-extract/css";
import { ColourEnum } from "./colour.enums";
import { vars } from "./theme.css";

// The fill and text of each colour, shared by tags and chips. Every pair keeps 13:1 contrast or more. Accent is
// outlined on white, so it never reads as a success.
export const colourFill = styleVariants({
  [ColourEnum.Gray]: { background: vars.color.layerAccent01, color: vars.color.text.primary },
  [ColourEnum.Accent]: {
    background: vars.color.background,
    color: vars.color.text.primary,
    boxShadow: `inset 0 0 0 ${vars.border.width} ${vars.color.accent.interactive}`,
  },
  [ColourEnum.Green]: { background: vars.color.notification.successBackground, color: vars.color.text.primary },
  [ColourEnum.Yellow]: { background: vars.color.notification.warningBackground, color: vars.color.text.primary },
  [ColourEnum.Red]: { background: vars.color.notification.errorBackground, color: vars.color.text.primary },
  [ColourEnum.Cyan]: { background: vars.color.notification.infoBackground, color: vars.color.text.primary },
  [ColourEnum.Ink]: { background: vars.color.text.primary, color: vars.color.text.onColor },
});
