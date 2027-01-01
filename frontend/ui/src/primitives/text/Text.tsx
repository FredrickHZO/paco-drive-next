import { createElement } from "react";
import { useSurface } from "../../foundations/surface.context";
import { OverflowText } from "../internal/overflow-text/OverflowText";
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
  const className = styles.root({ size, tone, surface: shownSurface });
  const text = (
    <OverflowText isTruncated={isTruncated}>
      {children}
    </OverflowText>
  );

  // createElement, because JSX on a choice of elements would want a ref that fits all of them at once.
  return createElement(as, { ...data, ref, className }, text);
};
