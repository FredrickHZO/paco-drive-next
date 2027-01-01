import { style } from "@vanilla-extract/css";
import { media } from "../../foundations/breakpoints";
import { messageBlock, messageIcon } from "../../foundations/layout.css";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

/** The actions 24px under the text. */
export const root = style(messageBlock);

export const wideIcon = style({
  ...messageIcon,
  display: "flex",
  "@media": {
    [media.belowMd]: { display: "none" },
  },
});

export const narrowIcon = style({
  ...messageIcon,
  display: "none",
  "@media": {
    [media.belowMd]: { display: "flex" },
  },
});

export const text = style({
  ...type.body02,
  maxWidth: vars.size.measure,
  color: vars.color.text.secondary,
});

export const detail = style({
  ...type.code02,
  margin: 0,
  color: vars.color.text.secondary,
});

export const actions = style({
  display: "flex",
  flexWrap: "wrap",
  gap: vars.space["03"],
  paddingTop: vars.space["06"],
});
