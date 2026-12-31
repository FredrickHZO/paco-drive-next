import {
  Heading,
  Stack,
  Text,
} from "@paco/ui";
import * as styles from "./Colours.css";

export const Colours = () => (
  <Stack gap={6}>
    <Heading level={2}>
      Colours
    </Heading>

    <div className={styles.grid}>
      {Object.entries(styles.fill).map(([name, className]) =>
        <Stack
          key={name}
          gap={2}
        >
          <div className={className} />

          <Text
            size="label"
            tone="secondary"
          >
            {name}
          </Text>
        </Stack>
      )}
    </div>
  </Stack>
);
