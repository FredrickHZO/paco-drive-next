import { type CSSProperties, createVar, type StyleRule } from "@vanilla-extract/css";
import { type Breakpoint, media } from "./breakpoints";

/** One CSS variable per breakpoint, which a component sets from a Responsive value with atEveryBreakpoint. */
export const breakpointVars = () =>
  ({
    sm: createVar(),
    md: createVar(),
    lg: createVar(),
    xlg: createVar(),
    max: createVar(),
  }) satisfies Record<Breakpoint, string>;

export type BreakpointVars = ReturnType<typeof breakpointVars>;

/** A style that follows a Responsive value: at each breakpoint it reads that breakpoint's variable. */
export const responsiveStyle = (vars: BreakpointVars, styleOf: (value: string) => CSSProperties): StyleRule => ({
  ...styleOf(vars.sm),
  "@media": {
    [media.md]: styleOf(vars.md),
    [media.lg]: styleOf(vars.lg),
    [media.xlg]: styleOf(vars.xlg),
    [media.max]: styleOf(vars.max),
  },
});
