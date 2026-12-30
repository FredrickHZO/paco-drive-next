import { style } from "@vanilla-extract/css";
import { media, vars } from "@paco/ui";

export const root = style({
  padding: vars.space["05"],
  "@media": {
    [media.md]: {
      padding: vars.space["10"],
    },
  },
});
