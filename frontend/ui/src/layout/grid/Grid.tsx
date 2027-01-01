import { assignInlineVars } from "@vanilla-extract/dynamic";
import { createElement } from "react";
import { atEveryBreakpoint } from "../../foundations/breakpoints";
import { isListElement } from "../../foundations/layout";
import { LayoutListContext } from "../../foundations/layout.context";
import { GridColumnsContext } from "./Grid.context";
import * as styles from "./Grid.css";
import type { GridProps } from "./Grid.props";
import { GridItem } from "./GridItem";

/** Children in equal columns, a step of the spacing scale or a hairline apart; the count may change with the width. */
export const Grid = ({ columns, gap, as = "div", children, ref, ...data }: GridProps) => {
  const count = atEveryBreakpoint(columns);
  const className = styles.root({ gap });
  const style = assignInlineVars(styles.columnsVars, {
    sm: `${count.sm}`,
    md: `${count.md}`,
    lg: `${count.lg}`,
    xlg: `${count.xlg}`,
    max: `${count.max}`,
  });

  // createElement, because JSX on a choice of elements would want a ref that fits all of them at once.
  const grid = createElement(as, { ...data, ref, className, style, children });

  return (
    <GridColumnsContext value={count}>
      <LayoutListContext value={isListElement(as)}>
        {grid}
      </LayoutListContext>
    </GridColumnsContext>
  );
};

Grid.Item = GridItem;
