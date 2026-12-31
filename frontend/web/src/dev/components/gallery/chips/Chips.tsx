import { useState } from "react";
import { Chip, ChipGroup, type ChipGroupOption, Heading, Stack, Text } from "@paco/ui";
import * as styles from "../buttons/Buttons.css";

const COLORS = ["gray", "accent", "green", "yellow", "red", "cyan", "ink"] as const;

export const Chips = () => {
  const [isImages, setIsImages] = useState(true);
  const [filters, setFilters] = useState<ChipGroupOption[]>([
    { value: "images", label: "Images" },
    { value: "month", label: "Modified: this month", color: "accent" },
    { value: "big", label: "Size: over 1 GB" },
    { value: "more", label: "+3", color: "ink" },
    { value: "locked", label: "Locked", isDisabled: true },
  ]);


  return (
    <Stack gap={6}>
      <Heading level={2}>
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

        {COLORS.map((color) =>
          <Chip
            key={color}
            color={color}
            defaultSelected
          >
            {color}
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
        value={filters}
        onChange={setFilters}
      />

      <Text data-testid="held-filters">
        {filters.map((filter) => filter.value).join(", ")}
      </Text>

      <ChipGroup
        label="Holds its own list"
        defaultValue={[{ value: "a", label: "Alpha" }, { value: "b", label: "Beta" }]}
        data-testid="own-list"
      />
    </Stack>
  );
};
