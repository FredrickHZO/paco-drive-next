import {
  Heading,
  Stack,
  Text,
} from "@paco/ui";
import * as styles from "./Spacing.css";

const STEPS = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"] as const;

export const Spacing = () => (
  <Stack gap={6}>
    <Heading level={2}>
      Spacing
    </Heading>

    {STEPS.map((step) =>
      <div
        key={step}
        className={styles.row}
      >
        <Text
          as="span"
          size="number"
        >
          {step}
        </Text>

        <div className={styles.bar[step]} />
      </div>
    )}
  </Stack>
);
