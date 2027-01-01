import { style } from "@vanilla-extract/css";
import { media } from "../../foundations/breakpoints";
import { colorTransition, insetOutline, stateSelector } from "../../foundations/interaction";
import { listReset } from "../../foundations/layout.css";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";
import { textColumn } from "./PageHeader.css";

export const root = style({
  ...textColumn,
  ...type.bodyCompact01,
  gridRow: 1,
  alignSelf: "end",
});

/** The whole trail from md, 8px above the title; below it, the link back takes its place. */
export const trail = style({
  ...listReset,
  display: "flex",
  flexWrap: "wrap",
  paddingBottom: vars.space["03"],
  "@media": {
    [media.belowMd]: { display: "none" },
  },
});

/** Each place after the first with a gray "/" before it, 8px on each side. */
export const crumb = style({
  display: "flex",
  minWidth: 0,
  selectors: {
    "& + &::before": {
      content: '"/"',
      paddingInline: vars.space["03"],
      color: vars.color.text.secondary,
    },
  },
});

const linkLook = {
  ...colorTransition,
  color: vars.color.accent.link,
  textDecoration: "none",
  cursor: "pointer",
  outline: "none",
  selectors: {
    [stateSelector.hovered]: { textDecoration: "underline" },
    [stateSelector.focusVisible]: insetOutline(vars.color.state.focus),
  },
};

export const link = style([linkLook, { minWidth: 0 }]);

/** The page itself, in ink, not a link. */
export const current = style({
  minWidth: 0,
  color: vars.color.text.primary,
});

/** Below md only: "‹" and the place above, as a link, 8px above the title. */
export const back = style({
  ...linkLook,
  display: "none",
  maxWidth: "100%",
  paddingBottom: vars.space["03"],
  alignItems: "center",
  gap: vars.space["02"],
  "@media": {
    [media.belowMd]: { display: "inline-flex" },
  },
});
