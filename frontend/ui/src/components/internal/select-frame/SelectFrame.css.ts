import { style } from "@vanilla-extract/css";
import { vars } from "../../../foundations/theme.css";
import { type } from "../../../foundations/type.css";

/**
 * The button covers the whole box, so a click anywhere opens the list and the list is as wide as the field. The
 * warning and the chevron sit under it, after the text.
 */
export const trigger = style({
  ...type.bodyCompact01,
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  paddingLeft: vars.space["05"],
  // Room for the warning and the chevron at the end of the box.
  paddingRight: vars.space["10"],
  border: 0,
  outline: "none",
  background: "transparent",
  color: "inherit",
  textAlign: "left",
  cursor: "pointer",
  selectors: {
    "&[data-disabled]": {
      cursor: "not-allowed",
    },
  },
});

export const value = style({
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  selectors: {
    "&[data-placeholder]": {
      color: vars.color.text.placeholder,
    },
  },
});

/** At the end of the box, after the warning; gray with the rest of the box when disabled. */
export const chevron = style({
  display: "flex",
  color: vars.color.icon.primary,
  selectors: {
    [`${trigger}[data-disabled] ~ * &`]: {
      color: vars.color.state.disabledText,
    },
  },
});

/**
 * Right under the field and as wide: white, a real 1px gray 50 border, no shadow. The button sits inside the field's
 * 1px border, so the list grows by that border on each side and moves out by it, below the field or above it.
 */
export const popover = style({
  width: `calc(var(--trigger-width) + 2 * ${vars.border.width})`,
  marginInline: `calc(-1 * ${vars.border.width})`,
  selectors: {
    "&[data-placement=bottom]": { marginTop: vars.border.width },
    // Placed above, React Aria positions the list from its bottom edge.
    "&[data-placement=top]": { marginBottom: vars.border.width },
  },
  background: vars.color.background,
  border: `${vars.border.width} solid ${vars.color.borderStrong01}`,
});
