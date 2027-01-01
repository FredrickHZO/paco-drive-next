/**
 * The breakpoints of DESIGN.md: the minimum width of each one, in px, and the media queries built from them, so the
 * values exist once for scripts and styles alike. sm is everything below md.
 */
export const breakpoint = {
  md: 672,
  lg: 1056,
  xlg: 1312,
  max: 1584,
};

export const media = {
  md: `screen and (width >= ${breakpoint.md}px)`,
  lg: `screen and (width >= ${breakpoint.lg}px)`,
  xlg: `screen and (width >= ${breakpoint.xlg}px)`,
  max: `screen and (width >= ${breakpoint.max}px)`,
  belowMd: `screen and (width < ${breakpoint.md}px)`,
  belowLg: `screen and (width < ${breakpoint.lg}px)`,
};

export type Breakpoint = "sm" | "md" | "lg" | "xlg" | "max";

/** One value per breakpoint, from the smallest: sm is required, a breakpoint left out takes the next smaller one's. */
export interface BreakpointValues<T> {
  sm: T;
  md?: T;
  lg?: T;
  xlg?: T;
  max?: T;
}

/**
 * A value for every width, or one per breakpoint, mobile first: `{ sm: 1, lg: 4 }` is 1 on phones and tablets and 4
 * from lg up.
 */
export type Responsive<T> = T | BreakpointValues<T>;

/**
 * A Responsive value at each of the five breakpoints, the ones left out filled from the next smaller. Every one is
 * written, so a layout inside another never inherits the outer one's value through the CSS variables.
 */
export const atEveryBreakpoint = <T extends string | number | boolean>(value: Responsive<T>): Record<Breakpoint, T> => {
  if (typeof value !== "object") {
    return { sm: value, md: value, lg: value, xlg: value, max: value };
  }
  const md = value.md ?? value.sm;
  const lg = value.lg ?? md;
  const xlg = value.xlg ?? lg;
  const max = value.max ?? xlg;
  return { sm: value.sm, md, lg, xlg, max };
};
