import {
  Heading,
  HeadingLevelEnum,
  HeadingSizeEnum,
  SpaceEnum,
  Stack,
  Text,
  TextColourEnum,
  TextSizeEnum,
} from "@paco/ui";

const TITLE_SAMPLE = "Holidays 2026";
const TEXT_SAMPLE = "Items stay in the trash for 30 days, then are deleted for good. 312.4 GB of 1 TB";

export const Type = () => (
  <Stack gap={SpaceEnum.Step06}>
    <Heading level={HeadingLevelEnum.H2}>
      Type
    </Heading>

    {Object.values(HeadingSizeEnum).map((size) =>
      <Stack
        key={size}
        gap={SpaceEnum.Step02}
      >
        <Text
          size={TextSizeEnum.Label}
          colour={TextColourEnum.Secondary}
        >
          {`Heading · ${size}`}
        </Text>

        <Heading
          level={HeadingLevelEnum.H3}
          size={size}
        >
          {TITLE_SAMPLE}
        </Heading>
      </Stack>
    )}

    {Object.values(TextSizeEnum).map((size) =>
      <Stack
        key={size}
        gap={SpaceEnum.Step02}
      >
        <Text
          size={TextSizeEnum.Label}
          colour={TextColourEnum.Secondary}
        >
          {`Text · ${size}`}
        </Text>

        <Text size={size}>
          {TEXT_SAMPLE}
        </Text>
      </Stack>
    )}

    {Object.values(TextColourEnum).map((colour) =>
      <Text
        key={colour}
        colour={colour}
      >
        {`Text colour · ${colour}`}
      </Text>
    )}
  </Stack>
);
