import { ACCENTS, AccentEnum, DEFAULT_ACCENT, Heading, HeadingLevelEnum, SpaceEnum, Stack, SwatchPicker } from "@paco/ui";

// The six personal accents as options; choosing one recolours the whole gallery, through the tokens.
const OPTIONS = Object.values(AccentEnum).map((accent) => ({
  value: accent,
  label: accent.charAt(0).toUpperCase() + accent.slice(1),
  colour: ACCENTS[accent].interactive,
  highlight: ACCENTS[accent].highlight,
}));

const changeAccent = (accent: string) => {
  document.documentElement.dataset.accent = accent;
};

export const Swatches = () => (
  <Stack gap={SpaceEnum.Step06}>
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
      defaultValue={AccentEnum.Plum}
      isDisabled
    />
  </Stack>
);
