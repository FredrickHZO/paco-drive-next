import { type StyleRule, styleVariants } from "@vanilla-extract/css";
import type { Color } from "./color";
import { vars } from "./theme.css";

/**
 * The fill and text of each color, shared by tags and chips. Every pair keeps 13:1 contrast or more. Accent is
 * outlined on white, so it never reads as a success. Plain styles for a component to apply under a state, such as a
 * chip that is on; classes, usable as recipe variants, for one that always shows its color, such as a tag.
 */
export const colorStyle: Record<Color, StyleRule> = {
  gray: { backgroundColor: vars.color.layerAccent01, color: vars.color.text.primary },
  accent: {
    backgroundColor: vars.color.background,
    color: vars.color.text.primary,
    boxShadow: `inset 0 0 0 ${vars.border.width} ${vars.color.accent.interactive}`,
  },
  green: { backgroundColor: vars.color.notification.successBackground, color: vars.color.text.primary },
  yellow: { backgroundColor: vars.color.notification.warningBackground, color: vars.color.text.primary },
  red: { backgroundColor: vars.color.notification.errorBackground, color: vars.color.text.primary },
  cyan: { backgroundColor: vars.color.notification.infoBackground, color: vars.color.text.primary },
  ink: { backgroundColor: vars.color.text.primary, color: vars.color.text.onColor },
};

export const colorFill = styleVariants(colorStyle);
