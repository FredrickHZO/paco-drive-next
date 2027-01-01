import { createVar, fallbackVar } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { media } from "../../foundations/breakpoints";
import {
  colorTransition,
  disabledCursor,
  focusRing,
  insetOutline,
  pendingCursor,
  stateSelector,
} from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";

/**
 * A ghost button's hover gray, set by a layer that is itself grayed under the pointer, such as a table's row, so the
 * button's hover still shows on it.
 */
export const ghostHoverVar = createVar();

/**
 * The label sits left at the same distance whatever the size; the right side keeps room for the icon, so the width
 * does not change when the spinner replaces it.
 */
export const root = recipe({
  base: {
    ...type.bodyCompact01,
    ...colorTransition,
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    maxWidth: "100%",
    paddingBlock: vars.space["03"],
    paddingLeft: vars.space["05"],
    paddingRight: vars.space["10"],
    border: `${vars.border.width} solid transparent`,
    borderRadius: vars.radius.none,
    textAlign: "left",
    cursor: "pointer",
    // Our own ring only, for the keyboard: not the browser's, as when focus comes back after a menu closed.
    outline: "none",
    selectors: {
      [stateSelector.focusVisible]: focusRing.accent,
      [stateSelector.pending]: pendingCursor,
      [stateSelector.disabled]: disabledCursor,
    },
  },
  variants: {
    kind: {
      primary: {
        background: vars.color.accent.interactive,
        color: vars.color.text.onColor,
        selectors: {
          [stateSelector.hovered]: { background: vars.color.accent.hover },
          [stateSelector.pressed]: { background: vars.color.accent.pressed },
          [stateSelector.disabled]: {
            background: vars.color.state.disabledFill,
            color: vars.color.state.disabledTextOnColor,
          },
        },
      },
      secondary: {
        background: vars.color.button.secondary,
        color: vars.color.text.onColor,
        selectors: {
          [stateSelector.hovered]: { background: vars.color.button.secondaryHover },
          [stateSelector.pressed]: { background: vars.color.button.secondaryPressed },
          [stateSelector.disabled]: {
            background: vars.color.state.disabledFill,
            color: vars.color.state.disabledTextOnColor,
          },
        },
      },
      tertiary: {
        background: "transparent",
        color: vars.color.accent.interactive,
        borderColor: vars.color.accent.interactive,
        selectors: {
          [stateSelector.hovered]: {
            background: vars.color.accent.interactive,
            color: vars.color.text.onColor,
          },
          [stateSelector.pressed]: {
            background: vars.color.accent.pressed,
            color: vars.color.text.onColor,
          },
          [stateSelector.disabled]: {
            background: "transparent",
            color: vars.color.state.disabledText,
            borderColor: vars.color.state.disabledBorder,
          },
        },
      },
      ghost: {
        background: "transparent",
        color: vars.color.accent.interactive,
        selectors: {
          [stateSelector.hovered]: { background: fallbackVar(ghostHoverVar, vars.color.state.hover) },
          [stateSelector.pressed]: { background: vars.color.layerActive01 },
          [stateSelector.disabled]: {
            background: "transparent",
            color: vars.color.state.disabledText,
          },
        },
      },
      danger: {
        background: vars.color.support.error,
        color: vars.color.text.onColor,
        selectors: {
          [stateSelector.hovered]: { background: vars.color.button.dangerHover },
          [stateSelector.pressed]: { background: vars.color.button.dangerPressed },
          [stateSelector.focusVisible]: focusRing.danger,
          [stateSelector.disabled]: {
            background: vars.color.state.disabledFill,
            color: vars.color.state.disabledTextOnColor,
          },
        },
      },
      warning: {
        background: vars.color.support.warning,
        color: vars.color.text.primary,
        selectors: {
          [stateSelector.hovered]: { background: vars.color.button.warningHover },
          [stateSelector.pressed]: { background: vars.color.button.warningPressed },
          [stateSelector.focusVisible]: focusRing.warning,
          [stateSelector.disabled]: {
            background: vars.color.state.disabledFill,
            color: vars.color.state.disabledTextOnColor,
          },
        },
      },
    },
    // On phones every size is the large one.
    size: {
      lg: { minHeight: vars.size.lg },
      md: {
        minHeight: vars.size.md,
        "@media": { [media.belowMd]: { minHeight: vars.size.lg } },
      },
      // 4px above and below, since 8px plus the 18px line would pass 32px.
      sm: {
        minHeight: vars.size.sm,
        paddingBlock: vars.space["02"],
        "@media": { [media.belowMd]: { minHeight: vars.size.lg, paddingBlock: vars.space["03"] } },
      },
    },
    // Only a ghost button changes with it, in the compound variants below.
    surface: {
      light: {},
      dark: {},
    },
    // Square, the icon in the middle.
    iconOnly: {
      true: {
        justifyContent: "center",
        padding: 0,
      },
    },
  },
  compoundVariants: [
    {
      variants: { iconOnly: true, size: "lg" },
      style: { width: vars.size.lg },
    },
    {
      variants: { iconOnly: true, size: "md" },
      style: {
        width: vars.size.md,
        "@media": { [media.belowMd]: { width: vars.size.lg } },
      },
    },
    {
      variants: { iconOnly: true, size: "sm" },
      style: {
        width: vars.size.sm,
        "@media": { [media.belowMd]: { width: vars.size.lg } },
      },
    },
    // A ghost icon draws in ink, not in the accent.
    {
      variants: { iconOnly: true, kind: "ghost" },
      style: { color: vars.color.icon.primary },
    },
    // On a dark bar: light ink, the shell's grays, a light outline inside the edge for the keyboard.
    {
      variants: { kind: "ghost", surface: "dark" },
      style: {
        color: vars.color.shell.text,
        selectors: {
          [stateSelector.hovered]: { background: vars.color.shell.hover },
          [stateSelector.pressed]: { background: vars.color.shell.pressed },
          [stateSelector.focusVisible]: {
            ...insetOutline(vars.color.shell.text),
            borderColor: "transparent",
            boxShadow: "none",
          },
          [stateSelector.disabled]: { background: "transparent", color: vars.color.shell.secondary },
        },
      },
    },
  ],
});

/**
 * The icon or the spinner. Next to a label it is pinned 16px from the outer right edge (the position starts inside the
 * border) and centred on the height; alone it sits in the middle of the square.
 */
export const icon = recipe({
  base: {
    display: "flex",
  },
  variants: {
    iconOnly: {
      false: {
        position: "absolute",
        right: `calc(${vars.space["05"]} - ${vars.border.width})`,
        top: "50%",
        transform: "translateY(-50%)",
      },
      true: {},
    },
  },
});
