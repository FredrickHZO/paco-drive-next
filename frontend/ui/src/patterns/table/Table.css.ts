import { createVar, globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { ghostHoverVar } from "../../components/button/Button.css";
import { media } from "../../foundations/breakpoints";
import { checkboxStyle } from "../../foundations/checkbox.css";
import { colorTransition, insetOutline, stateSelector } from "../../foundations/interaction";
import { vars } from "../../foundations/theme.css";
import { type, weight } from "../../foundations/type.css";

const whenNarrow = (rule: object) => ({
  "@media": {
    [media.belowMd]: rule,
  },
});

// The look of the header, and of the bar that takes its place when narrow: 48px on the accent layer gray, an ink
// rule under it.
const headerLook = {
  background: vars.color.layerAccent01,
  borderBottom: `${vars.border.width} solid ${vars.color.text.primary}`,
};

/** The narrow bar, then the table. */
export const frame = style({
  width: "100%",
});

/** As wide as its room; the columns keep the widths they are given. Narrow, a list of rows. */
export const root = style({
  width: "100%",
  borderCollapse: "collapse",
  tableLayout: "fixed",
  ...whenNarrow({ display: "block" }),
});

// the header

/** Narrow, there is no header: each row carries its own layout, and the narrow bar offers what the header does. */
export const header = style(whenNarrow({ display: "none" }));

/** The column's width, a CSS length or "auto". */
export const widthVar = createVar();

/** 48px, 600 weight. */
export const headerCell = recipe({
  base: {
    ...type.bodyCompact01,
    ...colorTransition,
    ...headerLook,
    width: widthVar,
    height: vars.size.lg,
    paddingInline: vars.space["05"],
    color: vars.color.text.primary,
    fontWeight: weight.semibold,
    verticalAlign: "middle",
    outline: "none",
    selectors: {
      [stateSelector.focusVisible]: insetOutline(vars.color.state.focus),
    },
  },
  variants: {
    align: {
      start: { textAlign: "start" },
      end: { textAlign: "end" },
    },
    isSortable: {
      true: {
        cursor: "pointer",
        selectors: {
          [stateSelector.hovered]: { background: vars.color.layerActive01 },
        },
      },
      false: {},
    },
  },
});

/** The text and its arrow, 8px apart; for figures at the end, the arrow first, so the text lines up with them. */
export const headerContent = recipe({
  base: {
    display: "flex",
    alignItems: "center",
    gap: vars.space["03"],
    minWidth: 0,
  },
  variants: {
    align: {
      start: {},
      end: { flexDirection: "row-reverse" },
    },
  },
});

/** Shown while sorted; faint while a sortable column is pointed at; hidden otherwise. */
export const headerArrow = recipe({
  base: {
    display: "flex",
    flexShrink: 0,
  },
  variants: {
    isSorted: {
      true: {},
      false: {
        color: vars.color.icon.secondary,
        visibility: "hidden",
        selectors: {
          [`${headerCell.classNames.base}[data-hovered] &`]: { visibility: "visible" },
        },
      },
    },
  },
});

/** The header's cell over the checkboxes, as narrow as a row is tall. */
export const selectionHeader = style({
  ...headerLook,
  width: vars.size.lg,
  height: vars.size.lg,
  padding: 0,
  textAlign: "center",
  verticalAlign: "middle",
});

// the narrow bar

/** Below md only, in the header's place, in its look. */
export const narrowBar = style({
  display: "none",
  ...whenNarrow({
    ...headerLook,
    display: "flex",
    alignItems: "center",
    // 48px for its controls, the ink rule below them, so a button's hover never covers it.
    boxSizing: "content-box",
    height: vars.size.lg,
    paddingInline: vars.space["05"],
    // On the accent layer gray, a ghost button's hover goes one gray further, so it shows.
    vars: { [ghostHoverVar]: vars.color.layerActive01 },
  }),
});

/** The order at the end: the column, then its arrow. */
export const narrowSort = style({
  display: "flex",
  alignItems: "center",
  marginInlineStart: "auto",
});

// the checkboxes

export const checkbox = style({
  display: "inline-flex",
  verticalAlign: "middle",
  cursor: "pointer",
  outline: "none",
});

/** The 16px box of every checkbox: on, mixed while some rows are chosen, disabled; round where one row is chosen. */
export const checkboxBox = recipe({
  base: {
    ...checkboxStyle.box,
    selectors: {
      [`${checkbox}[data-hovered] &`]: { background: vars.color.state.hover },
      [`${checkbox}[data-focus-visible] &`]: {
        outline: `${vars.border.focusWidth} solid ${vars.color.state.focus}`,
        outlineOffset: vars.border.width,
      },
      [`${checkbox}[data-selected] &, ${checkbox}[data-indeterminate] &`]: checkboxStyle.on,
      [`${checkbox}[data-disabled] &`]: checkboxStyle.disabled,
      [`${checkbox}[data-disabled][data-selected] &`]: checkboxStyle.disabledOn,
      [`${checkbox}[data-selected]:not([data-indeterminate]) &::after`]: checkboxStyle.tick,
      [`${checkbox}[data-indeterminate] &::after`]: checkboxStyle.dash,
    },
  },
  variants: {
    isRound: {
      true: { borderRadius: vars.radius.pill },
      false: {},
    },
  },
});

// the body

export const body = style(whenNarrow({ display: "block" }));

/** A row's checkbox cell; narrow, at the start, over both lines. */
export const selectionCell = style({
  width: vars.size.lg,
  padding: 0,
  textAlign: "center",
  verticalAlign: "middle",
  ...whenNarrow({
    position: "absolute",
    insetInlineStart: vars.space["05"],
    top: "50%",
    transform: "translateY(-50%)",
    width: "auto",
  }),
});

/** A cell; narrow, it lays itself out from its content's `place`. */
export const cell = style({
  ...type.bodyCompact01,
  paddingInline: vars.space["05"],
  color: "inherit",
  verticalAlign: "middle",
});

/** What a cell holds, in its column's alignment and type; narrow, its line's type. */
export const cellContent = recipe({
  base: {
    display: "block",
    minWidth: 0,
  },
  variants: {
    align: {
      start: { textAlign: "start" },
      end: { textAlign: "end" },
    },
    // Figures in Plex Mono, so columns of amounts and dates line up.
    isNumeric: {
      true: type.code02,
      false: {},
    },
    place: {
      first: {},
      second: whenNarrow({
        ...type.label01,
        color: vars.color.text.secondary,
      }),
      end: {},
      hidden: {},
    },
  },
  compoundVariants: [
    // Figures on the gray line keep Plex Mono, at the line's size.
    {
      variants: { isNumeric: true, place: "second" },
      style: whenNarrow({
        fontSize: type.label01.fontSize,
        lineHeight: type.label01.lineHeight,
      }),
    },
  ],
});

/** A detail row's one cell: its content as it is, edge to edge, with no padding. */
export const detailCell = style({
  padding: 0,
  ...whenNarrow({ display: "block" }),
});

const place = cellContent.classNames.variants.place;

/** 48px with a subtle rule under it. Narrow, two lines in 64px, with room kept for what sits at either side. */
export const row = recipe({
  base: {
    ...colorTransition,
    borderBottom: `${vars.border.width} solid ${vars.color.borderSubtle01}`,
    color: vars.color.text.primary,
    outline: "none",
  },
  variants: {
    isDetail: {
      false: {
        height: vars.size.lg,
        selectors: {
          [stateSelector.focusVisible]: insetOutline(vars.color.state.focus),
          [stateSelector.disabled]: { color: vars.color.state.disabledText, cursor: "not-allowed" },
          // A chosen row keeps its highlight under the pointer; the grays are for the others. No ring but the
          // keyboard's, so the rows' edges stay in line with the header's.
          "&[data-selected]": { backgroundColor: vars.color.accent.highlight },
          "&[data-hovered]:not([data-selected])": {
            backgroundColor: vars.color.state.hover,
            vars: { [ghostHoverVar]: vars.color.layerActive01 },
          },
          "&[data-pressed]:not([data-selected])": { backgroundColor: vars.color.state.pressed },
          // Narrow, between the first line and the second: a break a hair wider than the row, so it always takes a
          // line of its own and the values on either side share theirs.
          "&::after": whenNarrow({
            content: '""',
            order: 1,
            flexBasis: `calc(100% + ${vars.border.width})`,
            height: 0,
          }),
          [`&:has(> ${cell} > ${place.end})`]: whenNarrow({
            paddingInlineEnd: `calc(${vars.size.lg} + ${vars.space["03"]})`,
          }),
          [`&:has(> ${selectionCell})`]: whenNarrow({
            paddingInlineStart: `calc(${vars.space["05"]} * 2 + ${vars.size.checkbox})`,
          }),
        },
        ...whenNarrow({
          position: "relative",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          alignContent: "center",
          rowGap: vars.space["01"],
          height: "auto",
          minHeight: vars.size.twoLineRow,
          paddingBlock: vars.space["03"],
          paddingInline: vars.space["05"],
        }),
      },
      // Only the room of what it holds, under the row it belongs to.
      true: whenNarrow({ display: "block" }),
    },
    isOpenable: {
      true: { cursor: "pointer" },
      false: {},
    },
  },
});

// A row with its detail under it: one rule, under the detail.
globalStyle(`${row.classNames.base}:has(+ ${row.classNames.variants.isDetail.true})`, {
  borderBottom: "none",
});

const holding = (kind: string) => `${cell}:has(> ${kind})`;

// A value on a line: no wider than its text, shrinking with the others, so the line is cut and never breaks.
const onALine = {
  display: "flex",
  alignItems: "baseline",
  flex: "1 1 0",
  maxWidth: "max-content",
  minWidth: 0,
  padding: 0,
};

globalStyle(holding(place.first), whenNarrow({ ...onALine, order: 0 }));
globalStyle(holding(place.second), whenNarrow({ ...onALine, order: 2 }));

// A value after another on the same line starts with the dot between them.
const SEPARATOR = '"·"';
const firstAfterFirst = `${holding(place.first)} ~ ${holding(place.first)}::before`;
const secondAfterSecond = `${holding(place.second)} ~ ${holding(place.second)}::before`;
globalStyle(
  `${firstAfterFirst}, ${secondAfterSecond}`,
  whenNarrow({
    content: SEPARATOR,
    paddingInline: vars.space["02"],
    color: vars.color.text.secondary,
  }),
);

// At the end, over both lines, such as the row's menu.
globalStyle(
  holding(place.end),
  whenNarrow({
    position: "absolute",
    insetInlineEnd: vars.space["03"],
    top: "50%",
    transform: "translateY(-50%)",
    padding: 0,
  }),
);

globalStyle(holding(place.hidden), whenNarrow({ display: "none" }));

// A control in a cell, such as a menu's button, sits in the middle with no line gap under it.
globalStyle(`${cell} > *`, {
  verticalAlign: "middle",
});
