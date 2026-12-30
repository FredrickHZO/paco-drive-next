import { recipe } from "@vanilla-extract/recipes";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";
import { TextColourEnum, TextSizeEnum } from "./Text.enums";

export const root = recipe({
  base: {
    // A long name with no spaces breaks too, instead of running past a phone's screen.
    overflowWrap: "anywhere",
  },
  variants: {
    size: {
      [TextSizeEnum.Body]: type.body01,
      [TextSizeEnum.BodyCompact]: type.bodyCompact01,
      [TextSizeEnum.BodyLarge]: type.body02,
      [TextSizeEnum.Label]: type.label01,
      [TextSizeEnum.Number]: type.code02,
    },
    colour: {
      [TextColourEnum.Primary]: { color: vars.color.text.primary },
      [TextColourEnum.Secondary]: { color: vars.color.text.secondary },
      [TextColourEnum.Helper]: { color: vars.color.text.helper },
      [TextColourEnum.Error]: { color: vars.color.text.error },
      [TextColourEnum.Disabled]: { color: vars.color.state.disabledText },
    },
    truncate: {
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
