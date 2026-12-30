import type { StyleRule } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { SpaceEnum } from "../../foundations/space.enums";
import { vars } from "../../foundations/theme.css";

// One variant per step of the scale; a step's value is its key in vars.space.
const gap: Partial<Record<SpaceEnum, StyleRule>> = {};
for (const step of Object.values(SpaceEnum)) {
  gap[step] = { gap: vars.space[step] };
}

export const root = recipe({
  base: {
    display: "flex",
    flexDirection: "column",
  },
  variants: {
    gap,
  },
});
