import { useState } from "react";
import { Heading, HeadingLevelEnum, NumberField, SpaceEnum, Stack, Text } from "@paco/ui";
import * as styles from "../text-fields/TextFields.css";

const DECIMALS = { minimumFractionDigits: 1, maximumFractionDigits: 2 };
const PERCENT = { style: "percent" } as const;

export const NumberFields = () => {
  const [quota, setQuota] = useState<number | null>(50);
  const [copies, setCopies] = useState<number | null>(0);

  const copiesErrors = copies === null || copies < 1 ? ["Must be at least 1"] : [];

  return (
    <Stack gap={SpaceEnum.Step06}>
      <Heading level={HeadingLevelEnum.H2}>
        Number fields
      </Heading>

      <div className={styles.grid}>
        <NumberField
          label="Quota"
          value={quota}
          onChange={setQuota}
          minValue={1}
          maxValue={1000}
          unit="GB"
          showSteppers
          helpText="1 to 1000; arrows and − + change it, the wheel never does"
        />

        <NumberField
          label="Keep in the trash"
          defaultValue={30}
          minValue={1}
          step={1}
          unit="days"
          marking="optional"
          markingText="(optional)"
        />

        <NumberField
          label="Decimals"
          defaultValue={1234.5}
          formatOptions={DECIMALS}
          helpText="Shown as 1,234.5"
        />

        <NumberField
          label="Percent"
          defaultValue={0.25}
          formatOptions={PERCENT}
          step={0.01}
          showSteppers
        />

        <NumberField
          label="Copies"
          value={copies}
          onChange={setCopies}
          isInvalid={copiesErrors.length > 0}
          errors={copiesErrors}
          helpText="At least 1"
          showSteppers
        />

        <NumberField
          label="Disabled"
          defaultValue={12}
          unit="GB"
          isDisabled
          showSteppers
        />

        <NumberField
          label="Empty"
          placeholder="No value yet"
        />
      </div>

      <Text>
        {`Quota held by the page: ${quota === null ? "empty" : quota}`}
      </Text>
    </Stack>
  );
};
