import {
  Heading,
  HeadingLevelEnum,
  SpaceEnum,
  Stack,
  Text,
  TextColourEnum,
  TextSizeEnum,
} from "@paco/ui";
import * as styles from "./Colours.css";

export const Colours = () => (
  <Stack gap={SpaceEnum.Step06}>
    <Heading level={HeadingLevelEnum.H2}>
      Colours
    </Heading>

    <div className={styles.grid}>
      {Object.entries(styles.fill).map(([name, className]) =>
        <Stack
          key={name}
          gap={SpaceEnum.Step02}
        >
          <div className={className} />

          <Text
            size={TextSizeEnum.Label}
            colour={TextColourEnum.Secondary}
          >
            {name}
          </Text>
        </Stack>
      )}
    </div>
  </Stack>
);
