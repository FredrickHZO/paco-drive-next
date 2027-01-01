import { style } from "@vanilla-extract/css";
import { vars } from "../../foundations/theme.css";

/** 1px gray 20, edge to edge. */
export const root = style({
  height: vars.border.width,
  margin: 0,
  border: 0,
  background: vars.color.borderSubtle01,
});
