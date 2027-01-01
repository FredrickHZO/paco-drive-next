import { ACCENT_ATTRIBUTE, ACCENT_SWATCHES, type Accent, DEFAULT_ACCENT, Heading, Stack, SwatchPicker } from "@paco/ui";

// The six personal accents as options; choosing one recolours the whole gallery, through the tokens.
const ACCENTS: Accent[] = ["evergreen", "persimmon", "rust", "plum", "petrol", "moss"];
const OPTIONS = ACCENTS.map((accent) => ({
  value: accent,
  label: accent.charAt(0).toUpperCase() + accent.slice(1),
  ...ACCENT_SWATCHES[accent],
}));

type AccentOption = (typeof OPTIONS)[number];

const optionOf = (accent: Accent) => OPTIONS.find((option) => option.value === accent) ?? null;

const changeAccent = (option: AccentOption) => {
  document.documentElement.setAttribute(ACCENT_ATTRIBUTE, option.value);
};

export const Swatches = () => (
  <Stack gap={6}>
    <Heading level={2}>
      Swatch picker
    </Heading>

    <SwatchPicker
      label="Colour"
      helpText="Choosing one recolours the whole page"
      options={OPTIONS}
      defaultValue={optionOf(DEFAULT_ACCENT)}
      onChange={changeAccent}
    />

    <SwatchPicker
      label="Disabled"
      options={OPTIONS}
      defaultValue={optionOf("plum")}
      isDisabled
    />
  </Stack>
);
