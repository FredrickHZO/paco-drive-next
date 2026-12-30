import { AccentEnum } from "./accent.enums";

// The personal palette of DESIGN.md: the same six roles for each accent, contrast checked to WCAG AA. theme.css.ts
// turns them into vars.color.accent.

type AccentRoles = {
  interactive: string;
  hover: string;
  pressed: string;
  link: string;
  highlight: string;
  transfer: string;
};

export const DEFAULT_ACCENT = AccentEnum.Evergreen;

export const ACCENTS: Record<AccentEnum, AccentRoles> = {
  [AccentEnum.Evergreen]: {
    interactive: "#004a30",
    hover: "#003823",
    pressed: "#002a19",
    link: "#237a57",
    highlight: "#dff7ea",
    transfer: "#237a57",
  },
  [AccentEnum.Persimmon]: {
    interactive: "#b45300",
    hover: "#893e00",
    pressed: "#632a00",
    link: "#893e00",
    highlight: "#fff0e8",
    transfer: "#e16900",
  },
  [AccentEnum.Rust]: {
    interactive: "#b2532b",
    hover: "#8d3913",
    pressed: "#692401",
    link: "#8d3913",
    highlight: "#fff0ea",
    transfer: "#d4724a",
  },
  [AccentEnum.Plum]: {
    interactive: "#9356a6",
    hover: "#733c83",
    pressed: "#542761",
    link: "#733c83",
    highlight: "#fbeeff",
    transfer: "#b374c6",
  },
  [AccentEnum.Petrol]: {
    interactive: "#1c7f9b",
    hover: "#006178",
    pressed: "#004456",
    link: "#006178",
    highlight: "#e3f7ff",
    transfer: "#439eba",
  },
  [AccentEnum.Moss]: {
    interactive: "#6d7c18",
    hover: "#525e00",
    pressed: "#3a4200",
    link: "#525e00",
    highlight: "#f1f7e0",
    transfer: "#8a9a3d",
  },
};
