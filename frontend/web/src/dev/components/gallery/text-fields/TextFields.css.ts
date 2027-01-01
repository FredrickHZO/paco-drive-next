import { vars } from "@paco/ui";
import { style } from "@vanilla-extract/css";

export const grid = style({
  display: "grid",
  gridTemplateColumns: `repeat(auto-fill, minmax(calc(${vars.space["12"]} * 3), 1fr))`,
  gap: vars.space["07"],
});
