import { style } from "@vanilla-extract/css";
import { media } from "../../foundations/breakpoints";
import { vars } from "../../foundations/theme.css";

export const root = style({
  display: "flex",
  flexDirection: "column",
});

/** On phones each row is already 48px tall, so the rows touch. */
export const items = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.space["03"],
  "@media": {
    [media.belowMd]: { gap: 0 },
  },
});
