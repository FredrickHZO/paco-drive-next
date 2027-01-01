import type { StyleRule } from "@vanilla-extract/css";
import { colorTransition } from "./interaction";
import { vars } from "./theme.css";

/**
 * The 16px box with its tick or dash, as plain styles: a checkbox draws it next to its label, a multiselect's list
 * next to each item. Each applies them under its own states.
 */
export const checkboxStyle = {
  box: {
    ...colorTransition,
    position: "relative",
    flex: "none",
    width: vars.size.checkbox,
    height: vars.size.checkbox,
    border: `${vars.border.width} solid ${vars.color.icon.primary}`,
  },
  on: {
    background: vars.color.accent.interactive,
    borderColor: vars.color.accent.interactive,
  },
  disabled: {
    borderColor: vars.color.state.disabledBorder,
  },
  disabledOn: {
    background: vars.color.state.disabledFill,
    borderColor: vars.color.state.disabledFill,
  },
  // Two white sides of a small rectangle, turned.
  tick: {
    content: '""',
    position: "absolute",
    // A turned L only looks centred a little above the middle.
    top: "45%",
    left: "50%",
    width: vars.space["03"],
    height: vars.space["02"],
    borderLeft: `${vars.border.markWidth} solid ${vars.color.text.onColor}`,
    borderBottom: `${vars.border.markWidth} solid ${vars.color.text.onColor}`,
    transform: "translate(-50%, -50%) rotate(-45deg)",
  },
  // "Some": a white dash.
  dash: {
    content: '""',
    position: "absolute",
    top: "50%",
    left: "50%",
    width: vars.space["03"],
    borderBottom: `${vars.border.markWidth} solid ${vars.color.text.onColor}`,
    transform: "translate(-50%, -50%)",
  },
} satisfies Record<string, StyleRule>;
