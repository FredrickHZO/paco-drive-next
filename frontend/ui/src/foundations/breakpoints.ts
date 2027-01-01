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
