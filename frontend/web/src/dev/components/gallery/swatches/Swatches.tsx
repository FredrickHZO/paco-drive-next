import { ACCENT_ATTRIBUTE, ACCENT_SWATCHES, type Accent, DEFAULT_ACCENT, Heading, HeadingLevelEnum, Stack, SwatchPicker } from "@paco/ui";

// The six personal accents as options; choosing one recolours the whole gallery, through the tokens.
const ACCENTS: Accent[] = ["evergreen", "persimmon", "rust", "plum", "petrol", "moss"];
const OPTIONS = ACCENTS.map((accent) => ({
  value: accent,
  label: accent.charAt(0).toUpperCase() + accent.slice(1),
  ...ACCENT_SWATCHES[accent],
}));

const changeAccent = (accent: string) => {
  document.documentElement.setAttribute(ACCENT_ATTRIBUTE, accent);
};

export const Swatches = () => (
  <Stack gap={6}>
    <Heading level={HeadingLevelEnum.H2}>
      Swatch picker
    </Heading>

    <SwatchPicker
      label="Colour"
      helpText="Choosing one recolours the whole page"
      options={OPTIONS}
      defaultValue={DEFAULT_ACCENT}
      onChange={changeAccent}
    />

    <SwatchPicker
      label="Disabled"
      options={OPTIONS}
      defaultValue="plum"
      isDisabled
    />
  </Stack>
);
