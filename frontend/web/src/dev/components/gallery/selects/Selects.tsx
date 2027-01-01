import { useState } from "react";
import { Heading, Multiselect, Select, Stack, Text } from "@paco/ui";
import * as styles from "../text-fields/TextFields.css";

type Language = { value: string; label: string; speakers: number };

const LANGUAGES: Language[] = [
  { value: "en", label: "English", speakers: 1500 },
  { value: "it", label: "Italiano", speakers: 68 },
];

const COUNTRIES = [
  "Austria", "Belgium", "Croatia", "Denmark", "Estonia", "Finland", "France", "Germany", "Greece", "Ireland", "Italy",
  "Latvia", "Lithuania", "Malta", "Netherlands", "Portugal", "Slovakia", "Slovenia", "Spain",
].map((country) => ({ value: country.toLowerCase(), label: country, isDisabled: country === "Malta" }));

type Country = (typeof COUNTRIES)[number];

const LONG_NAMES = [
  { value: "bih", label: "Bosnia and Herzegovina" },
  { value: "mk", label: "Republic of North Macedonia" },
  { value: "gb", label: "United Kingdom of Great Britain and Northern Ireland" },
];

const pick = (values: string[]) => COUNTRIES.filter((country) => values.includes(country.value));

export const Selects = () => {
  const [language, setLanguage] = useState<Language | null>(LANGUAGES[0] ?? null);
  const [country, setCountry] = useState<Country | null>(null);
  const [visits, setVisits] = useState<Country[]>(pick(["italy", "spain", "france"]));

  const countryErrors = country === null ? ["Choose a country"] : [];
  // A choice rebuilt from elsewhere (a server, a URL): a new object with the same value is still the chosen one.
  const rebuilt = { value: "it", label: "Italiano", speakers: 68 };

  return (
    <Stack gap={6}>
      <Heading level={2}>
        Selects
      </Heading>

      <div className={styles.grid}>
        <Stack gap={3}>
          <Select
            label="Language"
            options={LANGUAGES}
            value={language}
            onChange={setLanguage}
            data-testid="language"
          />

          <Text data-testid="held-language">
            {`Held by the page: ${language === null ? "none" : `${language.label}, ${language.speakers}M speakers`}`}
          </Text>
        </Stack>

        <Select
          label="Country"
          isRequired
          placeholder="Choose one"
          options={COUNTRIES}
          value={country}
          onChange={setCountry}
          errors={countryErrors}
          helpText="Long list: it scrolls after eight; Malta is disabled"
        />

        <Select
          label="Disabled, a rebuilt object"
          options={LANGUAGES}
          defaultValue={rebuilt}
          isDisabled
        />

        <Stack gap={3}>
          <Multiselect
            label="Visited"
            placeholder="None yet"
            options={COUNTRIES}
            value={visits}
            onChange={setVisits}
            helpText="Chips: two show, the rest fold into +N"
          />

          <Text data-testid="held-visits">
            {`Held by the page: ${visits.map((visit) => visit.value).join(", ") || "none"}`}
          </Text>
        </Stack>

        <Multiselect
          label="Long names"
          options={LONG_NAMES}
          defaultValue={LONG_NAMES}
        />

        <Select
          label="No placeholder"
          options={LANGUAGES}
        />

        <Select
          label="Stale value"
          name="stale"
          options={LANGUAGES}
          value={{ value: "fr", label: "Français", speakers: 80 }}
          placeholder="Nothing chosen"
          data-testid="stale"
        />

        <Multiselect
          label="Count"
          placeholder="None"
          options={COUNTRIES}
          defaultValue={pick(["austria", "belgium"])}
          display="count"
        />
      </div>
    </Stack>
  );
};
