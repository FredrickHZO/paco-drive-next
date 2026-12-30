import { recipe } from "@vanilla-extract/recipes";
import { vars } from "../../foundations/theme.css";
import { IconSizeEnum } from "./Icon.enums";

// Lines get thinner on the large sizes, so those do not look heavy. In units of the drawing grid.
export const root = recipe({
  base: {
    flex: "none",
  },
  variants: {
    size: {
      [IconSizeEnum.Sm]: { width: vars.size.icon.sm, height: vars.size.icon.sm, strokeWidth: 1.5 },
      [IconSizeEnum.Md]: { width: vars.size.icon.md, height: vars.size.icon.md, strokeWidth: 1.5 },
      [IconSizeEnum.Lg]: { width: vars.size.icon.lg, height: vars.size.icon.lg, strokeWidth: 1.25 },
      [IconSizeEnum.Xl]: { width: vars.size.icon.xl, height: vars.size.icon.xl, strokeWidth: 1 },
    },
  },
});
