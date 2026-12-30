import { recipe } from "@vanilla-extract/recipes";
import { SpaceEnum } from "../../foundations/space.enums";
import { vars } from "../../foundations/theme.css";

export const root = recipe({
  base: {
    display: "flex",
    flexDirection: "column",
  },
  variants: {
    gap: {
      [SpaceEnum.Step01]: { gap: vars.space["01"] },
      [SpaceEnum.Step02]: { gap: vars.space["02"] },
      [SpaceEnum.Step03]: { gap: vars.space["03"] },
      [SpaceEnum.Step04]: { gap: vars.space["04"] },
      [SpaceEnum.Step05]: { gap: vars.space["05"] },
      [SpaceEnum.Step06]: { gap: vars.space["06"] },
      [SpaceEnum.Step07]: { gap: vars.space["07"] },
      [SpaceEnum.Step08]: { gap: vars.space["08"] },
      [SpaceEnum.Step09]: { gap: vars.space["09"] },
      [SpaceEnum.Step10]: { gap: vars.space["10"] },
      [SpaceEnum.Step11]: { gap: vars.space["11"] },
      [SpaceEnum.Step12]: { gap: vars.space["12"] },
    },
  },
});
