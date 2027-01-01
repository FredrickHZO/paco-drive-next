import { style } from "@vanilla-extract/css";
import { media } from "../../foundations/breakpoints";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

/** Ink with light type, the one dark surface of the system; 16px on each side, the parts 16px apart. */
export const root = style({
  ...type.bodyCompact01,
  position: "relative",
  display: "flex",
  alignItems: "center",
  gap: vars.space["05"],
  height: vars.size.header,
  paddingInline: vars.space["05"],
  background: vars.color.shell.background,
  color: vars.color.shell.text,
});

/** At the very left edge, only where the side column is a menu; gone from lg, with its gap. */
export const menuPlace = style({
  display: "flex",
  flexShrink: 0,
  marginLeft: `calc(-1 * ${vars.space["05"]})`,
  "@media": {
    [media.lg]: { display: "none" },
  },
});

export const brand = style({
  display: "flex",
  alignItems: "center",
  flexShrink: 0,
});

/** The room left between the brand and the actions; a field inside fills it and may shrink with it. */
export const search = style({
  flexGrow: 1,
  minWidth: 0,
});

export const actions = style({
  display: "flex",
  alignItems: "center",
  gap: vars.space["03"],
  flexShrink: 0,
});

/** Just under the bottom edge, over the page, so the line takes no room of its own and may unroll over the content. */
export const progress = style({
  position: "absolute",
  top: "100%",
  left: 0,
  right: 0,
});
