import { style } from "@vanilla-extract/css";
import { vars } from "../../../foundations/theme.css";
import { type } from "../../../foundations/type.css";

/** The line under a control brings its own 4px above it, so whatever holds it adds no space. */
export const helpText = style({
  ...type.label01,
  paddingTop: vars.space["02"],
  color: vars.color.text.helper,
});

export const errorText = style({
  ...type.label01,
  paddingTop: vars.space["02"],
  color: vars.color.text.error,
});
