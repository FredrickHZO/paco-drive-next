import { Heading, SegmentedControl, type SegmentedOption, Stack, Text } from "@paco/ui";
import { useState } from "react";
import * as styles from "../text-fields/TextFields.css";

const DENSITY = [
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
];

const VIEW: SegmentedOption[] = [
  { value: "list", label: "List", icon: "list" },
  { value: "grid", label: "Grid", icon: "grid", isDisabled: true },
];

const PERIOD = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year", isDisabled: true },
];

const optionOf = <T extends { value: string }>(options: T[], value: string) => options.find((option) => option.value === value) ?? null;

export const Segmented = () => {
  const [density, setDensity] = useState(DENSITY[0] ?? null);

  return (
    <Stack gap={6}>
      <Heading level={2}>
        Segmented controls
      </Heading>

      <div className={styles.grid}>
        <Stack gap={3}>
          <SegmentedControl
            label="Density"
            options={DENSITY}
            value={density}
            onChange={setDensity}
            helpText="Arrow keys move the choice"
          />

          <Text>
            {`Held by the page: ${density?.value ?? "none"}`}
          </Text>
        </Stack>

        <SegmentedControl
          label="View"
          options={VIEW}
          defaultValue={optionOf(VIEW, "grid")}
        />

        <SegmentedControl
          label="Period"
          options={PERIOD}
          defaultValue={optionOf(PERIOD, "week")}
        />

        <SegmentedControl
          label="Disabled"
          options={DENSITY}
          defaultValue={optionOf(DENSITY, "compact")}
          isDisabled
        />

        <SegmentedControl
          label="Disabled icons"
          options={VIEW}
          defaultValue={optionOf(VIEW, "list")}
          isDisabled
        />
      </div>
    </Stack>
  );
};
