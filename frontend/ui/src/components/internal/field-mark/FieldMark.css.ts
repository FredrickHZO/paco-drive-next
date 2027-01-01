import { style } from "@vanilla-extract/css";
import { vars } from "../../../foundations/theme.css";

export const asterisk = style({
  color: vars.color.text.error,
});

export const optionalText = style({
  color: vars.color.text.helper,
});
