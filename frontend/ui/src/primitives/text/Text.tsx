import { createElement } from "react";
import { textOf } from "../../foundations/props";
import { useSurface } from "../../foundations/surface.context";
import * as styles from "./Text.css";
import type { TextProps } from "./Text.props";

export const Text = ({
  size = "body",
  tone = "primary",
  surface,
  as = "p",
  isTruncated = false,
  children,
  ref,
  ...data
}: TextProps) => {
  const shownSurface = useSurface(surface);
  const className = styles.root({ size, tone, surface: shownSurface, isTruncated });
  // Cut text stays readable on hover; screen readers read it whole anyway.
  const title = isTruncated ? textOf(children) : undefined;

  // createElement, because JSX on a choice of elements would want a ref that fits all of them at once.
  return createElement(as, { ...data, ref, className, title, children });
};
