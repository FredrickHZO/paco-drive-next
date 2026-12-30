import {
  Heading,
  HeadingLevelEnum,
  SpaceEnum,
  Stack,
  Text,
  TextElementEnum,
  TextSizeEnum,
} from "@paco/ui";
import * as styles from "./Spacing.css";

export const Spacing = () => (
  <Stack gap={SpaceEnum.Step06}>
    <Heading level={HeadingLevelEnum.H2}>
      Spacing
    </Heading>

    {Object.values(SpaceEnum).map((step) =>
      <div
        key={step}
        className={styles.row}
      >
        <Text
          as={TextElementEnum.Span}
          size={TextSizeEnum.Number}
        >
          {step}
        </Text>

        <div className={styles.bar[step]} />
      </div>
    )}
  </Stack>
);
