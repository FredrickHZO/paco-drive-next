import { ColourEnum, Heading, HeadingLevelEnum, SpaceEnum, Stack, Tag } from "@paco/ui";
import * as styles from "../buttons/Buttons.css";

export const Tags = () => (
  <Stack gap={SpaceEnum.Step06}>
    <Heading level={HeadingLevelEnum.H2}>
      Tags
    </Heading>

    <div className={styles.row}>
      {Object.values(ColourEnum).map((colour) =>
        <Tag
          key={colour}
          colour={colour}
        >
          {colour}
        </Tag>
      )}
    </div>
  </Stack>
);
