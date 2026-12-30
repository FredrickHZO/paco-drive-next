import { useState } from "react";
import { Heading, HeadingLevelEnum, Select, SpaceEnum, Stack, Text } from "@paco/ui";
import * as styles from "../text-fields/TextFields.css";

const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "it", label: "Italiano" },
];

const COUNTRIES = [
  "Austria", "Belgium", "Croatia", "Denmark", "Estonia", "Finland", "France", "Germany", "Greece", "Ireland", "Italy",
  "Latvia", "Lithuania", "Malta", "Netherlands", "Portugal", "Slovakia", "Slovenia", "Spain",
].map((country) => ({ value: country.toLowerCase(), label: country, isDisabled: country === "Malta" }));

export const Selects = () => {
  const [language, setLanguage] = useState<string | null>("en");
  const [country, setCountry] = useState<string | null>(null);

  const countryErrors = country === null ? ["Choose a country"] : [];

  return (
    <Stack gap={SpaceEnum.Step06}>
      <Heading level={HeadingLevelEnum.H2}>
        Selects
      </Heading>

      <div className={styles.grid}>
        <Stack gap={SpaceEnum.Step03}>
          <Select
            label="Language"
            options={LANGUAGES}
            value={language}
            onChange={setLanguage}
          />

          <Text>
            {`Held by the page: ${language ?? "none"}`}
          </Text>
        </Stack>

        <Select
          label="Country"
          marking="required"
          placeholder="Choose one"
          options={COUNTRIES}
          value={country}
          onChange={setCountry}
          isInvalid={countryErrors.length > 0}
          errors={countryErrors}
          helpText="Long list: it scrolls after eight; Malta is disabled"
        />

        <Select
          label="Disabled"
          options={LANGUAGES}
          defaultValue="it"
          isDisabled
        />
      </div>
    </Stack>
  );
};
