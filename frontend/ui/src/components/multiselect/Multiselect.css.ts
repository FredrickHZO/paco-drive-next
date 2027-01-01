import { style } from "@vanilla-extract/css";
import { vars } from "../../foundations/theme.css";


// SelectionTags, a part of the Multiselect only
/** One line of tags; it never wraps, so the field keeps its height. */
export const selectionTags = style({
  display: "flex",
  alignItems: "center",
  gap: vars.space["02"],
  minWidth: 0,
  overflow: "hidden",
});

/** A choice's tag gives way when the box is narrow, its text cut with an ellipsis. */
export const selectionTagsChip = style({
  display: "flex",
  minWidth: 0,
});

/** "+N" never gives way: it is what tells there are more choices. */
export const selectionTagsMore = style({
  display: "flex",
  flex: "none",
});
