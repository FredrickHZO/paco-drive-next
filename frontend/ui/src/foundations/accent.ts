/**
 * The personal accents a person can choose. Each redefines vars.color.accent under the root element's attribute:
 * <html data-accent="plum">.
 */
export type Accent = "evergreen" | "persimmon" | "rust" | "plum" | "petrol" | "moss";

export const DEFAULT_ACCENT: Accent = "evergreen";

/** The attribute on the root element that selects the accent. */
export const ACCENT_ATTRIBUTE = "data-accent";

// A type, not an interface: the theme's token tree needs its index signature.
type AccentRoles = {
  interactive: string;
  hover: string;
  pressed: string;
  link: string;
  highlight: string;
  transfer: string;
};

/**
 * The personal palette of DESIGN.md: the same six roles for each accent, contrast checked to WCAG AA. theme.css.ts
 * turns them into vars.color.accent. Private: the library exports only the swatches below.
 */
export const ACCENT_PALETTES: Record<Accent, AccentRoles> = {
  evergreen: {
    interactive: "#004a30",
    hover: "#003823",
    pressed: "#002a19",
    link: "#237a57",
    highlight: "#dff7ea",
    transfer: "#237a57",
  },
  persimmon: {
    interactive: "#b45300",
    hover: "#893e00",
    pressed: "#632a00",
    link: "#893e00",
    highlight: "#fff0e8",
    transfer: "#e16900",
  },
  rust: {
    interactive: "#b2532b",
    hover: "#8d3913",
    pressed: "#692401",
    link: "#8d3913",
    highlight: "#fff0ea",
    transfer: "#d4724a",
  },
  plum: {
    interactive: "#9356a6",
    hover: "#733c83",
    pressed: "#542761",
    link: "#733c83",
    highlight: "#fbeeff",
    transfer: "#b374c6",
  },
  petrol: {
    interactive: "#1c7f9b",
    hover: "#006178",
    pressed: "#004456",
    link: "#006178",
    highlight: "#e3f7ff",
    transfer: "#439eba",
  },
  moss: {
    interactive: "#6d7c18",
    hover: "#525e00",
    pressed: "#3a4200",
    link: "#525e00",
    highlight: "#f1f7e0",
    transfer: "#8a9a3d",
  },
};

/** The two colors a picker shows for each accent: its interactive role above, its highlight below. */
export interface AccentSwatch {
  color: string;
  highlight: string;
}

export const ACCENT_SWATCHES: Record<Accent, AccentSwatch> = {
  evergreen: { color: ACCENT_PALETTES.evergreen.interactive, highlight: ACCENT_PALETTES.evergreen.highlight },
  persimmon: { color: ACCENT_PALETTES.persimmon.interactive, highlight: ACCENT_PALETTES.persimmon.highlight },
  rust: { color: ACCENT_PALETTES.rust.interactive, highlight: ACCENT_PALETTES.rust.highlight },
  plum: { color: ACCENT_PALETTES.plum.interactive, highlight: ACCENT_PALETTES.plum.highlight },
  petrol: { color: ACCENT_PALETTES.petrol.interactive, highlight: ACCENT_PALETTES.petrol.highlight },
  moss: { color: ACCENT_PALETTES.moss.interactive, highlight: ACCENT_PALETTES.moss.highlight },
};
