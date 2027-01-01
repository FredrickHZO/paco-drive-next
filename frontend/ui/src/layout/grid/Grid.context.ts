import { createContext } from "react";
import type { Breakpoint } from "../../foundations/breakpoints";
import type { GridColumns } from "./Grid.props";

/** What a grid tells its cells: its column count at each breakpoint, so a cell never spans more. */
export const GridColumnsContext = createContext<Record<Breakpoint, GridColumns> | null>(null);
