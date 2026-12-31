import { Button, ButtonKindEnum, Heading, Stack, Tag, Text, TextField } from "@paco/ui";
import * as styles from "./Spacing.css";

const STEPS = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"] as const;
const TAGS = ["Images", "Videos", "Documents", "Archives", "Audio", "Code", "Fonts", "Spreadsheets", "Slides"];

export const Spacing = () => (
  <Stack gap={6}>
    <Heading level={2}>
      Spacing
    </Heading>

    {STEPS.map((step) =>
      <Stack
        key={step}
        gap={5}
        direction="row"
        align="center"
      >
        <Text
          as="span"
          size="number"
        >
          {step}
        </Text>

        <div className={styles.bar[step]} />
      </Stack>
    )}

    <Text
      size="label"
      tone="secondary"
    >
      Stack in a row: centred, the button at the far end, wrapping when narrow
    </Text>

    <Stack
      gap={3}
      direction="row"
      align="center"
      justify="between"
      data-testid="row-between"
    >
      <Text>Left</Text>

      <Button kind={ButtonKindEnum.Secondary}>Right</Button>
    </Stack>

    <Stack
      gap={3}
      direction="row"
      isWrapping
      data-testid="row-wrap"
    >
      {TAGS.map((tag) =>
        <Tag key={tag}>
          {tag}
        </Tag>
      )}
    </Stack>

    <Stack
      gap={3}
      direction="row"
      align="end"
      data-testid="row-grow"
    >
      <Stack.Item isGrowing>
        <TextField label="Search" />
      </Stack.Item>

      <Button kind={ButtonKindEnum.Secondary}>Filter</Button>
    </Stack>

    <Stack
      as="ul"
      gap={2}
      data-testid="list"
    >
      {TAGS.slice(0, 3).map((tag) =>
        <Stack.Item
          key={tag}
          as="li"
        >
          <Text>{tag}</Text>
        </Stack.Item>
      )}
    </Stack>
  </Stack>
);
