import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { media } from "../../foundations/breakpoints";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

// Above the content that scrolls under it, as the frame's header is.
const ABOVE_THE_PAGE = 1;

/**
 * The last thing in the frame's content, held at the bottom of the screen while the page scrolls, so the page keeps
 * room for it whatever its height. Below lg edge to edge, across the page's margins; from lg as wide as the content, so
 * the side column stays clear. A gray line above it, the tint of its status. On phones the message above and the two
 * buttons under it, halves of the width.
 */
export const root = recipe({
  base: {
    ...type.bodyCompact01,
    position: "sticky",
    bottom: 0,
    zIndex: ABOVE_THE_PAGE,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: vars.space["05"],
    // It sits on the content's bottom edge, over the room the content keeps below its last text.
    marginBottom: `calc(-1 * ${vars.space["10"]})`,
    // At the end of the content, at the bottom of the screen even when the page is short.
    marginTop: "auto",
    background: vars.color.background,
    borderTop: `${vars.border.width} solid ${vars.color.borderSubtle01}`,
    color: vars.color.text.secondary,
    "@media": {
      [media.belowMd]: {
        flexWrap: "wrap",
        marginInline: `calc(-1 * ${vars.space["05"]})`,
      },
      [media.md]: {
        paddingLeft: vars.space["07"],
        marginInline: `calc(-1 * ${vars.space["07"]})`,
      },
      [media.lg]: {
        paddingLeft: vars.space["05"],
        marginInline: 0,
      },
    },
  },
  variants: {
    status: {
      unsaved: {},
      saving: {},
      saved: {
        background: vars.color.notification.successBackground,
        color: vars.color.text.primary,
      },
      error: {
        background: vars.color.notification.errorBackground,
        color: vars.color.text.primary,
      },
    },
  },
});

/** The message, with a check before it once saved. */
export const message = style({
  display: "flex",
  alignItems: "center",
  gap: vars.space["03"],
  minWidth: 0,
  paddingBlock: vars.space["04"],
  "@media": {
    [media.belowMd]: { flexBasis: "100%", paddingInline: vars.space["05"] },
  },
});

export const check = style({
  display: "flex",
  flexShrink: 0,
  color: vars.color.support.success,
});

/** The two 48px buttons, side by side at the right edge; on phones each half the width. */
export const actions = style({
  display: "flex",
  flexShrink: 0,
  "@media": {
    [media.belowMd]: {
      flexBasis: "100%",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
    },
  },
});
