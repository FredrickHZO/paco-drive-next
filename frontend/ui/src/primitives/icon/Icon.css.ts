import { recipe } from "@vanilla-extract/recipes";
import { vars } from "../../foundations/theme.css";

/** Lines get thinner on the large sizes, so those do not look heavy. In units of the drawing grid. */
export const root = recipe({
  base: {
    flex: "none",
  },
  variants: {
    size: {
      sm: { width: vars.size.icon.sm, height: vars.size.icon.sm, strokeWidth: 1.5 },
      md: { width: vars.size.icon.md, height: vars.size.icon.md, strokeWidth: 1.5 },
      lg: { width: vars.size.icon.lg, height: vars.size.icon.lg, strokeWidth: 1.25 },
      xl: { width: vars.size.icon.xl, height: vars.size.icon.xl, strokeWidth: 1 },
    },
  },
});
