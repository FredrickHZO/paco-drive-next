import { style } from "@vanilla-extract/css";
import { media } from "../../foundations/breakpoints";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";
import { textColumn } from "./PageHeader.css";

export const root = style({
  ...textColumn,
  ...type.heading06,
  gridRow: 2,
  margin: 0,
  color: vars.color.text.primary,
  overflowWrap: "anywhere",
  "@media": {
    [media.belowMd]: {
      ...type.heading04,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },
  },
});
