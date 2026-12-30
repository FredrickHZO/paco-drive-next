import { recipe } from "@vanilla-extract/recipes";
import { media } from "../../foundations/breakpoints";
import { colourTransition, disabledCursor, focusRing, pendingCursor, stateSelector } from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type } from "../../foundations/type.css";
import { ButtonKindEnum, ButtonSizeEnum } from "./Button.enums";

// The label sits left at the same distance whatever the size; the right side keeps room for the icon, so the width
// does not change when the spinner replaces it.
export const root = recipe({
  base: {
    ...type.bodyCompact01,
    ...colourTransition,
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    paddingBlock: vars.space["03"],
    paddingLeft: vars.space["05"],
    paddingRight: vars.space["10"],
    border: `${vars.border.width} solid transparent`,
    borderRadius: vars.radius.none,
    textAlign: "left",
    cursor: "pointer",
    selectors: {
      [stateSelector.focusVisible]: focusRing.accent,
      [stateSelector.pending]: pendingCursor,
      [stateSelector.disabled]: disabledCursor,
    },
  },
  variants: {
    kind: {
      [ButtonKindEnum.Primary]: {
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
      [ButtonKindEnum.Secondary]: {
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
      [ButtonKindEnum.Tertiary]: {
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
      [ButtonKindEnum.Ghost]: {
        background: "transparent",
        color: vars.color.accent.interactive,
        selectors: {
          [stateSelector.hovered]: { background: vars.color.state.hover },
          [stateSelector.pressed]: { background: vars.color.layerActive01 },
          [stateSelector.disabled]: {
            background: "transparent",
            color: vars.color.state.disabledText,
          },
        },
      },
      [ButtonKindEnum.Danger]: {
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
      [ButtonKindEnum.Warning]: {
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
      [ButtonSizeEnum.Lg]: { minHeight: vars.size.lg },
      [ButtonSizeEnum.Md]: {
        minHeight: vars.size.md,
        "@media": { [media.belowMd]: { minHeight: vars.size.lg } },
      },
      // 4px above and below, since 8px plus the 18px line would pass 32px.
      [ButtonSizeEnum.Sm]: {
        minHeight: vars.size.sm,
        paddingBlock: vars.space["02"],
        "@media": { [media.belowMd]: { minHeight: vars.size.lg, paddingBlock: vars.space["03"] } },
      },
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
      variants: { iconOnly: true, size: ButtonSizeEnum.Lg },
      style: { width: vars.size.lg },
    },
    {
      variants: { iconOnly: true, size: ButtonSizeEnum.Md },
      style: {
        width: vars.size.md,
        "@media": { [media.belowMd]: { width: vars.size.lg } },
      },
    },
    {
      variants: { iconOnly: true, size: ButtonSizeEnum.Sm },
      style: {
        width: vars.size.sm,
        "@media": { [media.belowMd]: { width: vars.size.lg } },
      },
    },
    // A ghost icon draws in ink, not in the accent.
    {
      variants: { iconOnly: true, kind: ButtonKindEnum.Ghost },
      style: { color: vars.color.icon.primary },
    },
  ],
});

// The icon or the spinner. Next to a label it is pinned 16px from the outer right edge (the position starts inside the
// border) and centred on the height; alone it sits in the middle of the square.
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
