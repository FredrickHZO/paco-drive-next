import { createElement } from "react";
import { isListElement } from "../../foundations/layout";
import { LayoutListContext } from "../../foundations/layout.context";
import * as styles from "./Stack.css";
import type { StackProps } from "./Stack.props";
import { StackItem } from "./StackItem";

/** Children in a column or a row, a step of the spacing scale apart. */
export const Stack = ({
  gap,
  direction = "column",
  align = "stretch",
  justify = "start",
  isWrapping = false,
  as = "div",
  children,
  ref,
  ...data
}: StackProps) => {
  const className = styles.root({ gap, direction, align, justify, isWrapping });

  // createElement, because JSX on a choice of elements would want a ref that fits all of them at once.
  const stack = createElement(as, { ...data, ref, className, children });

  return (
    <LayoutListContext value={isListElement(as)}>
      {stack}
    </LayoutListContext>
  );
};

Stack.Item = StackItem;
