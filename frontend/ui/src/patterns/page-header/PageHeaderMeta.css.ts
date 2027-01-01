import { style } from "@vanilla-extract/css";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";
import { textColumn } from "./PageHeader.css";

/** 2px under the title. */
export const root = style({
  ...textColumn,
  ...type.bodyCompact01,
  gridRow: 3,
  margin: 0,
  paddingTop: vars.space["01"],
  color: vars.color.text.secondary,
});
