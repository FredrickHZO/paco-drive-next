import { Heading, Stack, Tag, Text } from "@paco/ui";
import * as styles from "../buttons/Buttons.css";

const COUNT = 12;
const COLORS = ["gray", "accent", "green", "yellow", "red", "cyan", "ink"] as const;

export const Tags = () => (
  <Stack gap={6}>
    <Heading level={2}>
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

      <Tag
        color="ink"
        data-testid="count-tag"
      >
        {COUNT} new
      </Tag>
    </div>

    <Text data-testid="count-text">
      {COUNT} items, <strong>3 GB</strong> in all
    </Text>
  </Stack>
);
