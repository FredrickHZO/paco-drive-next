import type { Ref } from "react";
import { textOf } from "../../foundations/props";
import * as styles from "./Text.css";
import type { TextProps } from "./Text.props";

export const Text = ({
  size = "body",
  tone = "primary",
  as = "p",
  isTruncated = false,
  children,
  ref,
  ...data
}: TextProps) => {
  const Element = as;
  // Cut text stays readable on hover; screen readers read it whole anyway.
  const title = isTruncated ? textOf(children) : undefined;
  // A paragraph and a span are both HTMLElement, and React sets the one it renders; TypeScript wants one of them.
  const elementRef = ref as Ref<HTMLParagraphElement> | undefined;

  return (
    <Element
      {...data}
      ref={elementRef}
      className={styles.root({ size, tone, isTruncated })}
      title={title}
    >
      {children}
    </Element>
  );
};
