import { assignVars, createGlobalTheme, createGlobalThemeContract, globalStyle } from "@vanilla-extract/css";
import { ACCENT_ATTRIBUTE, ACCENT_PALETTES, type Accent, DEFAULT_ACCENT } from "./accent";
import { breakpoint } from "./breakpoints";

// The tokens of DESIGN.md. Components read them as `vars.…`, so a misspelt token does not compile; the CSS variables
// keep readable names (--color-state-hover).

// camelCase token paths become kebab-case CSS variables, as DESIGN.md names them: layerAccent01 → layer-accent-01.
const LOWER_THEN_UPPER = /([a-z])([A-Z])/g;
const LETTER_THEN_DIGIT = /([a-zA-Z])(\d)/g;

const SANS = '"IBM Plex Sans", "Helvetica Neue", Arial, sans-serif';
const MONO = '"IBM Plex Mono", Menlo, Consolas, monospace';

const toKebabCase = (segment: string) => {
  const splitWords = segment.replace(LOWER_THEN_UPPER, "$1-$2");
  const splitNumbers = splitWords.replace(LETTER_THEN_DIGIT, "$1-$2");
  return splitNumbers.toLowerCase();
};

export const vars = createGlobalThemeContract(
  {
    font: { sans: null, mono: null },
    color: {
      background: null,
      layer01: null,
      layer02: null,
      layerAccent01: null,
      layerActive01: null,
      field01: null,
      borderSubtle01: null,
      borderStrong01: null,
      text: { primary: null, secondary: null, helper: null, placeholder: null, onColor: null, error: null },
      icon: { primary: null, secondary: null },
      shell: { background: null, text: null, secondary: null, hover: null, pressed: null },
      button: {
        secondary: null,
        secondaryHover: null,
        secondaryPressed: null,
        dangerHover: null,
        dangerPressed: null,
        warningHover: null,
        warningPressed: null,
      },
      state: {
        hover: null,
        pressed: null,
        focus: null,
        focusDanger: null,
        focusWarning: null,
        disabledFill: null,
        disabledBorder: null,
        disabledText: null,
        disabledTextOnColor: null,
      },
      support: { error: null, success: null, warning: null, info: null },
      notification: { errorBackground: null, successBackground: null, warningBackground: null, infoBackground: null },
      progressTrack: null,
      tooltip: { background: null, text: null },
      toast: {
        background: null,
        text: null,
        secondary: null,
        raised: null,
        pressed: null,
        error: null,
        warning: null,
        success: null,
      },
      chipPressed: null,
      hoverVeil: null,
      pressedVeil: null,
      overlay: null,
      // The contract only takes the keys: the roles every accent defines.
      accent: ACCENT_PALETTES[DEFAULT_ACCENT],
    },
    space: {
      "01": null,
      "02": null,
      "03": null,
      "04": null,
      "05": null,
      "06": null,
      "07": null,
      "08": null,
      "09": null,
      "10": null,
      "11": null,
      "12": null,
    },
    size: { sm: null, md: null, lg: null, icon: { sm: null, md: null, lg: null, xl: null }, checkbox: null, switch: { width: null, height: null }, swatchTile: null, dialog: { sm: null, md: null, lg: null }, menu: { min: null, max: null }, toast: null, progressTrack: null, underlineOffset: null, header: null, navRow: null, twoLineRow: null, page: null, dot: null, tile: { compact: null, large: null }, measure: null },
    radius: { none: null, pill: null, round: null },
    border: { width: null, focusWidth: null, spinnerWidth: null, markWidth: null, statusWidth: null },
    motion: { fast: null, moderate: null, spinner: null, sweep: null, easing: null },
    shadow: { float: null },
  },
  (_value, path) => {
    const words = path.map(toKebabCase);
    return words.join("-");
  },
);

createGlobalTheme(":root", vars, {
  font: { sans: SANS, mono: MONO },
  color: {
    background: "#ffffff",
    layer01: "#f3f3f3",
    layer02: "#ffffff",
    layerAccent01: "#e1e1e1",
    layerActive01: "#c9c9c9",
    field01: "#f3f3f3",
    borderSubtle01: "#e1e1e1",
    borderStrong01: "#909090",
    text: {
      primary: "#131313",
      secondary: "#575757",
      helper: "#575757",
      placeholder: "#acacac",
      onColor: "#ffffff",
      error: "#d11b41",
    },
    icon: { primary: "#131313", secondary: "#575757" },
    // Pressed is gray 60, one step past the hover.
    shell: { background: "#131313", text: "#f3f3f3", secondary: "#c9c9c9", hover: "#3d3d3d", pressed: "#575757" },
    // Danger and warning rest on the fixed status colours below.
    button: {
      secondary: "#3d3d3d",
      secondaryHover: "#262626",
      secondaryPressed: "#131313",
      dangerHover: "#a4002d",
      dangerPressed: "#77001e",
      warningHover: "#c6ac06",
      warningPressed: "#a79000",
    },
    // Shared by every interactive component. Focus follows the person's accent; danger and warning keep their own.
    state: {
      hover: "#e8e8e8",
      pressed: vars.color.layerAccent01,
      focus: vars.color.accent.interactive,
      focusDanger: "#d11b41",
      focusWarning: "#857300",
      disabledFill: "#c9c9c9",
      disabledBorder: "#c9c9c9",
      disabledText: "#acacac",
      disabledTextOnColor: "#909090",
    },
    // Fixed, whatever the accent.
    support: { error: "#d11b41", success: "#028b36", warning: "#f6d732", info: "#00809a" },
    notification: {
      errorBackground: "#ffefef",
      successBackground: "#e2fbe5",
      warningBackground: "#fbf4d4",
      infoBackground: "#e2f8ff",
    },
    progressTrack: "#e1e1e1",
    tooltip: { background: "#131313", text: "#f3f3f3" },
    // The shell's grays, and the support colours of a dark theme, the ones that read on it.
    toast: {
      background: vars.color.shell.background,
      text: vars.color.shell.text,
      secondary: vars.color.shell.secondary,
      // One step lighter: the progress track, the "+N more" line, the × under the pointer.
      raised: vars.color.shell.hover,
      pressed: vars.color.shell.pressed,
      error: "#fa4d56",
      warning: "#f1c21b",
      success: "#42be65",
    },
    // Gray 40: a selectable chip held down, one step past its gray 30 hover.
    chipPressed: "#acacac",
    // Laid over any colour to take it one step darker under the pointer (a chosen chip, the × of a notification), and
    // two steps while held down.
    hoverVeil: "rgba(19, 19, 19, 0.1)",
    pressedVeil: "rgba(19, 19, 19, 0.2)",
    // Ink at 50%, behind a dialog.
    overlay: "rgba(19, 19, 19, 0.5)",
    accent: ACCENT_PALETTES[DEFAULT_ACCENT],
  },
  space: {
    "01": "2px",
    "02": "4px",
    "03": "8px",
    "04": "12px",
    "05": "16px",
    "06": "24px",
    "07": "32px",
    "08": "40px",
    "09": "48px",
    "10": "64px",
    "11": "80px",
    "12": "96px",
  },
  // Control heights (phones always use lg), the four icon sizes and fixed component sizes.
  size: { sm: "32px", md: "40px", lg: "48px", icon: { sm: "16px", md: "20px", lg: "32px", xl: "48px" }, checkbox: "16px", switch: { width: "48px", height: "24px" }, swatchTile: "192px", dialog: { sm: "480px", md: "600px", lg: "800px" }, menu: { min: "160px", max: "288px" }, toast: "400px", progressTrack: "4px", underlineOffset: "3px", header: "48px", navRow: "36px", twoLineRow: "64px", page: `${breakpoint.max}px`, dot: "8px", tile: { compact: "64px", large: "144px" }, measure: "65ch" },
  radius: { none: "0", pill: "12px", round: "50%" },
  border: { width: "1px", focusWidth: "2px", spinnerWidth: "2px", markWidth: "2px", statusWidth: "3px" },
  motion: { fast: "110ms", moderate: "240ms", spinner: "690ms", sweep: "1400ms", easing: "cubic-bezier(0.2, 0, 0.38, 0.9)" },
  // Dialogs and toasts only.
  shadow: { float: "0 2px 6px rgba(0, 0, 0, 0.3)" },
});

// Each accent redefines vars.color.accent under the root's attribute.
const accentRule = (accent: Accent) => {
  globalStyle(`:root[${ACCENT_ATTRIBUTE}="${accent}"]`, {
    vars: assignVars(vars.color.accent, ACCENT_PALETTES[accent]),
  });
};

accentRule("evergreen");
accentRule("persimmon");
accentRule("rust");
accentRule("plum");
accentRule("petrol");
accentRule("moss");

// Every transition and animation uses these durations, so zero here means no movement anywhere.
globalStyle(":root", {
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      vars: {
        [vars.motion.fast]: "0ms",
        [vars.motion.moderate]: "0ms",
        [vars.motion.spinner]: "0ms",
        [vars.motion.sweep]: "0ms",
      },
    },
  },
});
