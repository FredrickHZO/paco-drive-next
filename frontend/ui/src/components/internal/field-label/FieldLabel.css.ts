import { style } from "@vanilla-extract/css";
import { vars } from "../../../foundations/theme.css";
import { type } from "../../../foundations/type.css";

/** The label brings its own 8px above the control, so whatever holds it adds no space. */
export const root = style({
  ...type.label01,
  display: "block",
  maxWidth: "100%",
  paddingBottom: vars.space["03"],
  color: vars.color.text.secondary,
});
