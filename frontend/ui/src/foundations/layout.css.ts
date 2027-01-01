import type { CSSProperties } from "@vanilla-extract/css";
import { vars } from "./theme.css";

/** What the layouts and the message blocks share as styles. */

/** As a list, a layout keeps no margin, indent or bullets of its own: the gap lays it out. */
export const listReset = {
  margin: 0,
  padding: 0,
  listStyle: "none",
};

/**
 * A block that stands for an empty or failed place, as the empty state and the status page draw it: flush left, never
 * centred, 80px under what is above, its parts 8px apart; its icon gray, a step away from the title.
 */
export const messageBlock: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: vars.space["03"],
  paddingTop: vars.space["11"],
};

export const messageIcon: CSSProperties = {
  paddingBottom: vars.space["03"],
  color: vars.color.icon.secondary,
};

/** The gap of a layout at each step of the spacing scale: the one list Stack and Grid share as a recipe variant. */
export const spaceGap = {
  1: { gap: vars.space["01"] },
  2: { gap: vars.space["02"] },
  3: { gap: vars.space["03"] },
  4: { gap: vars.space["04"] },
  5: { gap: vars.space["05"] },
  6: { gap: vars.space["06"] },
  7: { gap: vars.space["07"] },
  8: { gap: vars.space["08"] },
  9: { gap: vars.space["09"] },
  10: { gap: vars.space["10"] },
  11: { gap: vars.space["11"] },
  12: { gap: vars.space["12"] },
};
