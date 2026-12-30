import {
  Heading,
  HeadingLevelEnum,
  Icon,
  IconNameEnum,
  IconSizeEnum,
  SpaceEnum,
  Stack,
  Text,
  TextColourEnum,
  TextSizeEnum,
} from "@paco/ui";
import * as styles from "./Icons.css";

export const Icons = () => (
  <Stack gap={SpaceEnum.Step06}>
    <Heading level={HeadingLevelEnum.H2}>
      Icons
    </Heading>

    {Object.values(IconSizeEnum).map((size) =>
      <Stack
        key={size}
        gap={SpaceEnum.Step03}
      >
        <Text
          size={TextSizeEnum.Label}
          colour={TextColourEnum.Secondary}
        >
          {`Icon · ${size}`}
        </Text>

        <div className={styles.grid}>
          {Object.values(IconNameEnum).map((name) =>
            <Icon
              key={name}
              name={name}
              size={size}
            />
          )}
        </div>
      </Stack>
    )}
  </Stack>
);
