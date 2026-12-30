import { useState } from "react";
import { Chip, ChipGroup, ColourEnum, Heading, HeadingLevelEnum, SpaceEnum, Stack, Text } from "@paco/ui";
import * as styles from "../buttons/Buttons.css";

export const Chips = () => {
  const [isImages, setIsImages] = useState(true);
  const [filters, setFilters] = useState([
    { value: "images", label: "Images" },
    { value: "month", label: "Modified: this month", colour: ColourEnum.Accent },
    { value: "big", label: "Size: over 1 GB" },
    { value: "more", label: "+3", colour: ColourEnum.Ink },
    { value: "locked", label: "Locked", isDisabled: true },
  ]);

  const removeFilters = (values: string[]) => {
    setFilters(filters.filter((filter) => !values.includes(filter.value)));
  };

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

      <ChipGroup
        label="Active filters"
        chips={filters}
        onRemove={removeFilters}
      />
    </Stack>
  );
};
