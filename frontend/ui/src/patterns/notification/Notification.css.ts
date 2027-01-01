import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { vars } from "../../foundations/theme.css";
import { type, weight } from "../../foundations/type.css";

// The status bar on the left, drawn inside the box so it takes no room from the text.
const bar = (color: string) => `inset ${vars.border.statusWidth} 0 0 ${color}`;

/** 16px inside, the icon, the text and the × 12px apart, all on the first line. */
export const root = recipe({
  base: {
    display: "flex",
    alignItems: "flex-start",
    gap: vars.space["04"],
    width: "100%",
    padding: vars.space["05"],
  },
  variants: {
    kind: {
      error: {
        background: vars.color.notification.errorBackground,
        boxShadow: bar(vars.color.support.error),
      },
      warning: {
        background: vars.color.notification.warningBackground,
        boxShadow: bar(vars.color.support.warning),
      },
      success: {
        background: vars.color.notification.successBackground,
        boxShadow: bar(vars.color.support.success),
      },
      info: {
        background: vars.color.notification.infoBackground,
        boxShadow: bar(vars.color.support.info),
      },
    },
  },
});

/** The status colour, except the warning icon: yellow does not read on its tint. */
export const icon = recipe({
  base: {
    flexShrink: 0,
    display: "flex",
  },
  variants: {
    kind: {
      error: { color: vars.color.support.error },
      warning: { color: vars.color.icon.primary },
      success: { color: vars.color.support.success },
      info: { color: vars.color.support.info },
    },
  },
});

export const text = style({
  ...type.body01,
  flexGrow: 1,
  minWidth: 0,
  color: vars.color.text.primary,
});

export const title = style({
  fontWeight: weight.semibold,
});

export const actions = style({
  marginLeft: vars.space["04"],
});
