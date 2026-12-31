import { useState } from "react";
import { Heading, HeadingLevelEnum, Stack, Switch, Text } from "@paco/ui";
import * as styles from "../text-fields/TextFields.css";

export const Switches = () => {
  const [isOnline, setIsOnline] = useState(true);

  return (
    <Stack gap={6}>
      <Heading level={HeadingLevelEnum.H2}>
        Switches
      </Heading>

      <div className={styles.grid}>
        <Stack gap={5}>
          <Switch
            label="Show hidden files"
            isSelected={isOnline}
            onChange={setIsOnline}
            onText="On"
            offText="Off"
          />

          <Text>
            {`Held by the page: ${isOnline ? "on" : "off"}`}
          </Text>
        </Stack>

        <Switch
          label="Show space used"
          helpText="In the side column, under the pages"
          onText="On"
          offText="Off"
          defaultSelected
        />

        <Stack gap={5}>
          <Switch
            label="Disabled, on"
            isDisabled
            defaultSelected
          />

          <Switch
            label="Disabled, off"
            isDisabled
          />

          <Switch
            label="Read only"
            isReadOnly
            defaultSelected
          />

          <Switch />
        </Stack>
      </div>
    </Stack>
  );
};
