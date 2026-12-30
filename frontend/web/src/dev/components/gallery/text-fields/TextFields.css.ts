import { style } from "@vanilla-extract/css";
import { vars } from "@paco/ui";

export const grid = style({
  display: "grid",
  gridTemplateColumns: `repeat(auto-fill, minmax(calc(${vars.space["12"]} * 3), 1fr))`,
  gap: vars.space["07"],
});
