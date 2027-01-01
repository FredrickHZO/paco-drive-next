import { createElement } from "react";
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
  return createElement(as, { ...data, ref, className, children });
};

Stack.Item = StackItem;
