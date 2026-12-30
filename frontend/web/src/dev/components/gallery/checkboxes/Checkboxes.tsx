import { useState } from "react";
import { Checkbox, CheckboxGroup, Heading, HeadingLevelEnum, SpaceEnum, Stack, Text } from "@paco/ui";
import * as styles from "../text-fields/TextFields.css";

const FRUITS = ["Apples", "Pears", "Plums"];

export const Checkboxes = () => {
  const [fruits, setFruits] = useState<string[]>(["Apples"]);
  const [days, setDays] = useState<string[]>([]);

  const allFruits = fruits.length === FRUITS.length;
  const someFruits = fruits.length > 0 && !allFruits;
  const daysErrors = days.length === 0 ? ["Choose at least one day"] : [];

  return (
    <Stack gap={SpaceEnum.Step06}>
      <Heading level={HeadingLevelEnum.H2}>
        Checkboxes
      </Heading>

      <div className={styles.grid}>
        <Stack gap={SpaceEnum.Step03}>
          <Checkbox
            isSelected={allFruits}
            isIndeterminate={someFruits}
            onChange={(isSelected) => setFruits(isSelected ? FRUITS : [])}
          >
            All fruits
          </Checkbox>

          <CheckboxGroup
            label="Fruits"
            value={fruits}
            onChange={setFruits}
          >
            {FRUITS.map((fruit) =>
              <Checkbox
                key={fruit}
                value={fruit}
              >
                {fruit}
              </Checkbox>
            )}
          </CheckboxGroup>

          <Text>
            {`Chosen: ${fruits.join(", ") || "none"}`}
          </Text>
        </Stack>

        <CheckboxGroup
          label="Days"
          marking="required"
          value={days}
          onChange={setDays}
          isInvalid={daysErrors.length > 0}
          errors={daysErrors}
          helpText="Tick one to clear the error"
        >
          <Checkbox value="mon">
            Monday
          </Checkbox>

          <Checkbox value="tue">
            Tuesday
          </Checkbox>
        </CheckboxGroup>

        <Stack gap={SpaceEnum.Step03}>
          <Checkbox defaultSelected>
            On
          </Checkbox>

          <Checkbox>
            Off
          </Checkbox>

          <Checkbox
            isDisabled
            defaultSelected
          >
            Disabled, on
          </Checkbox>

          <Checkbox isDisabled>
            Disabled, off
          </Checkbox>

          <Checkbox>
            A long label that wraps onto a second line when the column is narrow
          </Checkbox>
        </Stack>
      </div>
    </Stack>
  );
};
