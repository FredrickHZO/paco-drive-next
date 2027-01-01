import {
  Heading,
  type HeadingSize,
  Icon,
  Stack,
  Text,
  type TextSize,
  type TextTone,
} from "@paco/ui";

const HEADING_SIZES: HeadingSize[] = ["display", "page-title", "large-title", "section", "subsection"];
const TEXT_SIZES: TextSize[] = ["body", "body-compact", "body-large", "label", "number"];
const TONES: TextTone[] = ["primary", "secondary", "helper", "error", "disabled"];

const COUNT = 7;
const IS_NEW = true;
const IS_OLD = false;

const TITLE_SAMPLE = "Holidays 2026";
const TEXT_SAMPLE = "Items stay in the trash for 30 days, then are deleted for good. 312.4 GB of 1 TB";

export const Type = () => (
  <Stack gap={6}>
    <Heading level={2}>
      Type
    </Heading>

    {HEADING_SIZES.map((size) =>
      <Stack
        key={size}
        gap={2}
      >
        <Text
          size="label"
          tone="secondary"
        >
          {`Heading · ${size}`}
        </Text>

        <Heading
          level={3}
          size={size}
        >
          {TITLE_SAMPLE}
        </Heading>
      </Stack>
    )}

    {TEXT_SIZES.map((size) =>
      <Stack
        key={size}
        gap={2}
      >
        <Text
          size="label"
          tone="secondary"
        >
          {`Text · ${size}`}
        </Text>

        <Text size={size}>
          {TEXT_SAMPLE}
        </Text>
      </Stack>
    )}

    {TONES.map((tone) =>
      <Text
        key={tone}
        tone={tone}
      >
        {`Text tone · ${tone}`}
      </Text>
    )}

    <Icon
      name="more"
      data-testid="probe-icon"
    />

    <Text
      isTruncated
      data-testid="probe-truncated"
    >
      {COUNT} items{IS_NEW && " new"}{IS_OLD && " old"}
    </Text>
  </Stack>
);
