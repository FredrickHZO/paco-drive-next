import { createElement } from "react";
import * as styles from "./StackItem.css";
import type { StackItemProps } from "./StackItem.props";

/** One child of a stack that needs more than to sit in it: to take the room left, or to be a list item. */
export const StackItem = ({ isGrowing = false, as = "div", children, ref, ...data }: StackItemProps) => {
  const className = styles.root({ isGrowing });

  // createElement, because JSX on a choice of elements would want a ref that fits all of them at once.
  return createElement(as, { ...data, ref, className, children });
};
