import { style } from "@vanilla-extract/css";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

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

export const eye = style({
  display: "flex",
  padding: 0,
  border: 0,
  background: "transparent",
  color: vars.color.icon.primary,
  cursor: "pointer",
  selectors: {
    "&[data-disabled]": {
      color: vars.color.state.disabledText,
      cursor: "not-allowed",
    },
  },
});
