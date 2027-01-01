import { style } from "@vanilla-extract/css";
import { messageBlock, messageIcon } from "../../foundations/layout.css";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

/** The action 16px under the text. */
export const root = style(messageBlock);

export const icon = style({
  ...messageIcon,
  display: "flex",
});

export const text = style({
  ...type.body01,
  maxWidth: vars.size.measure,
  color: vars.color.text.secondary,
});

export const action = style({
  paddingTop: vars.space["05"],
});
