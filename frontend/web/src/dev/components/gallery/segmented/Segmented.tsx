import { useState } from "react";
import { Heading, SegmentedControl, type SegmentedOption, Stack, Text } from "@paco/ui";
import * as styles from "../text-fields/TextFields.css";

const DENSITY = [
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
];

const VIEW: SegmentedOption[] = [
  { value: "list", label: "List", icon: "list" },
  { value: "grid", label: "Grid", icon: "grid" },
];

const PERIOD = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
];

export const Segmented = () => {
  const [density, setDensity] = useState("comfortable");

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
            {`Held by the page: ${density}`}
          </Text>
        </Stack>

        <SegmentedControl
          label="View"
          options={VIEW}
          defaultValue="grid"
        />

        <SegmentedControl
          label="Period"
          options={PERIOD}
          defaultValue="week"
        />

        <SegmentedControl
          label="Disabled"
          options={DENSITY}
          defaultValue="compact"
          isDisabled
        />

        <SegmentedControl
          label="Disabled icons"
          options={VIEW}
          defaultValue="list"
          isDisabled
        />
      </div>
    </Stack>
  );
};
