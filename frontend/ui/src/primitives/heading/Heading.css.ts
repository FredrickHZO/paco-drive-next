import { recipe } from "@vanilla-extract/recipes";
import { type } from "../../foundations/type.css";

export const root = recipe({
  base: {
    textWrap: "balance",
    // A long name with no spaces breaks too, instead of running past a phone's screen.
    overflowWrap: "anywhere",
  },
  variants: {
    size: {
      display: type.heading07,
      "page-title": type.heading06,
      "large-title": type.heading05,
      section: type.heading03,
      subsection: type.headingCompact02,
    },
  },
});
