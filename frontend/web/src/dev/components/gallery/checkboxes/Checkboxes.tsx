import { useState } from "react";
import { Checkbox, CheckboxGroup, Heading, Stack, Text } from "@paco/ui";
import * as styles from "../text-fields/TextFields.css";

const FRUITS = [
  { value: "apples", label: "Apples" },
  { value: "pears", label: "Pears" },
  { value: "plums", label: "Plums" },
];

const DAYS = [
  { value: "mon", label: "Monday" },
  { value: "tue", label: "Tuesday" },
];

type Option = { value: string; label: string };

export const Checkboxes = () => {
  const [fruits, setFruits] = useState<Option[]>(FRUITS.slice(0, 1));
  const [days, setDays] = useState<Option[]>([]);

  const allFruits = fruits.length === FRUITS.length;
  const someFruits = fruits.length > 0 && !allFruits;
  const daysErrors = days.length === 0 ? ["Choose at least one day"] : [];

  return (
    <Stack gap={6}>
      <Heading level={2}>
        Checkboxes
      </Heading>

      <div className={styles.grid}>
        <Stack gap={3}>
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
            options={FRUITS}
          />

          <Text>
            {`Chosen: ${fruits.map((fruit) => fruit.label).join(", ") || "none"}`}
          </Text>
        </Stack>

        <CheckboxGroup
          label="Days"
          isRequired
          value={days}
          onChange={setDays}
          errors={daysErrors}
          helpText="Tick one to clear the error"
          options={DAYS}
        />

        <Checkbox
          isRequired
          errors={["Accept the terms to go on"]}
          data-testid="terms"
        >
          I accept the <a href="#terms">terms</a>
        </Checkbox>

        <Stack gap={3}>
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
