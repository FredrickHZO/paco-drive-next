import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { media } from "../../../foundations/breakpoints";
import { colourTransition, disabledCursor, focusRing } from "../../../foundations/interaction";
import { vars } from "../../../foundations/theme.css";
import { type } from "../../../foundations/type.css";

// 8px between label and box, 4px between box and the line under it.
export const root = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.space["02"],
});

export const label = style({
  ...type.label01,
  paddingBottom: vars.space["02"],
  color: vars.color.text.secondary,
});

export const asterisk = style({
  color: vars.color.text.error,
});

export const markingText = style({
  color: vars.color.text.helper,
});

// The box and, after it, the field's unit.
export const boxRow = style({
  display: "flex",
  alignItems: "center",
  gap: vars.space["03"],
});

// Never wraps or shrinks: on a narrow screen the box gives way instead.
export const unit = style({
  ...type.bodyCompact01,
  flexShrink: 0,
  whiteSpace: "nowrap",
  color: vars.color.text.secondary,
});

// The gray box with its bottom rule. The border runs all round, transparent except at the bottom, so the shared focus
// ring can take it over.
export const box = recipe({
  base: {
    ...colourTransition,
    flex: 1,
    minWidth: 0,
    display: "flex",
    alignItems: "center",
    gap: vars.space["03"],
    minHeight: vars.size.md,
    paddingInline: vars.space["05"],
    background: vars.color.field01,
    border: `${vars.border.width} solid transparent`,
    borderBottomColor: vars.color.borderStrong01,
    "@media": {
      [media.belowMd]: { minHeight: vars.size.lg },
    },
    selectors: {
      "&:hover": { background: vars.color.state.hover },
      "&:focus-within": focusRing.accent,
    },
  },
  variants: {
    // The red ring stays while the field is focused, so a selected field never looks fixed when it is not.
    isInvalid: {
      true: {
        ...focusRing.danger,
        selectors: {
          "&:focus-within": focusRing.danger,
        },
      },
      false: {},
    },
    // Only what is inside the box turns gray; the label and the line under it keep their colours.
    isDisabled: {
      true: {
        ...disabledCursor,
        color: vars.color.state.disabledText,
        selectors: {
          "&:hover": { background: vars.color.field01 },
        },
      },
      false: {},
    },
  },
  compoundVariants: [
    // A disabled field drops its bottom rule, unless it is invalid: the red ring must stay whole.
    {
      variants: { isDisabled: true, isInvalid: false },
      style: { borderBottomColor: "transparent" },
    },
  ],
});

// The input every field types into, the first thing in the box.
export const input = style({
  ...type.bodyCompact01,
  flex: 1,
  minWidth: 0,
  alignSelf: "stretch",
  padding: 0,
  border: 0,
  outline: "none",
  background: "transparent",
  color: "inherit",
  cursor: "inherit",
  "::placeholder": {
    color: vars.color.text.placeholder,
    // Firefox makes placeholders paler on its own.
    opacity: 1,
  },
  selectors: {
    // Edge adds its own password eye; the field has one already.
    "&::-ms-reveal": { display: "none" },
    // Chrome, Edge and Safari add a clear button to search fields; the design has none.
    "&::-webkit-search-cancel-button": { WebkitAppearance: "none" },
    // Chrome paints autofilled fields light blue; a shadow inside the input covers it with the field's gray.
    "&:-webkit-autofill": {
      boxShadow: `inset 0 0 0 ${vars.size.lg} ${vars.color.field01}`,
      WebkitTextFillColor: vars.color.text.primary,
    },
    // Safari on phones fades disabled inputs on its own.
    "&:disabled": {
      opacity: 1,
      WebkitTextFillColor: "currentColor",
    },
  },
});

export const errorIcon = style({
  display: "flex",
  color: vars.color.support.error,
});

export const helpText = style({
  ...type.label01,
  color: vars.color.text.helper,
});

export const errorText = style({
  ...type.label01,
  color: vars.color.text.error,
});
