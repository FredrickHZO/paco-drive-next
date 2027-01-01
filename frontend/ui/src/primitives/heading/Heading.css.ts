import { recipe } from "@vanilla-extract/recipes";
import { media } from "../../foundations/breakpoints";
import { type } from "../../foundations/type.css";

export const root = recipe({
  base: {
    textWrap: "balance",
    minWidth: 0,
    // A long name with no spaces breaks too, instead of running past a phone's screen.
    overflowWrap: "anywhere",
  },
  variants: {
    size: {
      display: type.heading07,
      "page-title": type.heading06,
      // 28/36 on phones.
      "large-title": { ...type.heading05, "@media": { [media.belowMd]: type.heading04 } },
      section: type.heading03,
      subsection: type.headingCompact02,
    },
  },
});
