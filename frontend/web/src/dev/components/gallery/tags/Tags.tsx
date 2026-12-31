import { Heading, HeadingLevelEnum, Stack, Tag } from "@paco/ui";
import * as styles from "../buttons/Buttons.css";

const COLORS = ["gray", "accent", "green", "yellow", "red", "cyan", "ink"] as const;

export const Tags = () => (
  <Stack gap={6}>
    <Heading level={HeadingLevelEnum.H2}>
      Tags
    </Heading>

    <div className={styles.row}>
      {COLORS.map((color) =>
        <Tag
          key={color}
          color={color}
        >
          {color}
        </Tag>
      )}
    </div>
  </Stack>
);
