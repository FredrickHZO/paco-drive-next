import { createElement, useContext } from "react";
import { LayoutListContext } from "../../foundations/layout.context";
import * as styles from "./StackItem.css";
import type { StackItemProps } from "./StackItem.props";

/** One child of a stack that needs more than to sit in it: to take the room left, or to be a list item or landmark. */
export const StackItem = ({ isGrowing = false, as, children, ref, ...data }: StackItemProps) => {
  const isInList = useContext(LayoutListContext);
  const element = as ?? (isInList ? "li" : "div");
  const className = styles.root({ isGrowing });

  // createElement, because JSX on a choice of elements would want a ref that fits all of them at once.
  return createElement(element, { ...data, ref, className, children });
};
