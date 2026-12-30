import { useState } from "react";
import { Chip, ColourEnum, Heading, HeadingLevelEnum, SpaceEnum, Stack, Text } from "@paco/ui";
import * as styles from "../buttons/Buttons.css";

export const Chips = () => {
  const [isImages, setIsImages] = useState(true);

  return (
    <Stack gap={SpaceEnum.Step06}>
      <Heading level={HeadingLevelEnum.H2}>
        Chips
      </Heading>

      <div className={styles.row}>
        <Chip
          isSelected={isImages}
          onChange={setIsImages}
        >
          Images
        </Chip>

        <Chip>
          Videos
        </Chip>

        {Object.values(ColourEnum).map((colour) =>
          <Chip
            key={colour}
            colour={colour}
            defaultSelected
          >
            {colour}
          </Chip>
        )}

        <Chip isDisabled>
          Disabled
        </Chip>

        <Chip
          isDisabled
          defaultSelected
        >
          Disabled, on
        </Chip>
      </div>

      <Text>
        {`Images held by the page: ${isImages ? "on" : "off"}`}
      </Text>
    </Stack>
  );
};
