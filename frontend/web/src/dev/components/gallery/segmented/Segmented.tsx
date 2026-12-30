import { useState } from "react";
import { Heading, HeadingLevelEnum, IconNameEnum, SegmentedControl, SpaceEnum, Stack, Text } from "@paco/ui";
import * as styles from "../text-fields/TextFields.css";

const DENSITY = [
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
];

const VIEW = [
  { value: "list", label: "List", icon: IconNameEnum.List },
  { value: "grid", label: "Grid", icon: IconNameEnum.Grid },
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
    <Stack gap={SpaceEnum.Step06}>
      <Heading level={HeadingLevelEnum.H2}>
        Segmented controls
      </Heading>

      <div className={styles.grid}>
        <Stack gap={SpaceEnum.Step03}>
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
