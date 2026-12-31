import { recipe } from "@vanilla-extract/recipes";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

export const root = recipe({
  base: {
    // A long name with no spaces breaks too, instead of running past a phone's screen.
    overflowWrap: "anywhere",
  },
  variants: {
    size: {
      body: type.body01,
      "body-compact": type.bodyCompact01,
      "body-large": type.body02,
      label: type.label01,
      number: type.code02,
    },
    tone: {
      primary: { color: vars.color.text.primary },
      secondary: { color: vars.color.text.secondary },
      helper: { color: vars.color.text.helper },
      error: { color: vars.color.text.error },
      disabled: { color: vars.color.state.disabledText },
    },
    isTruncated: {
      // An ellipsis needs a block; inside a flex row the parent also needs minWidth: 0.
      true: {
        display: "block",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
      },
    },
  },
});
