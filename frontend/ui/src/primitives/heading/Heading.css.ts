import { recipe } from "@vanilla-extract/recipes";
import { type } from "../../foundations/type.css";
import { HeadingSizeEnum } from "./Heading.enums";

export const root = recipe({
  base: {
    textWrap: "balance",
    // A long name with no spaces breaks too, instead of running past a phone's screen.
    overflowWrap: "anywhere",
  },
  variants: {
    size: {
      [HeadingSizeEnum.Display]: type.heading07,
      [HeadingSizeEnum.PageTitle]: type.heading06,
      [HeadingSizeEnum.LargeTitle]: type.heading05,
      [HeadingSizeEnum.Section]: type.heading03,
      [HeadingSizeEnum.Subsection]: type.headingCompact02,
    },
  },
});
