import * as styles from "./Text.css";
import { TextColourEnum, TextElementEnum, TextSizeEnum } from "./Text.enums";
import type { TextProps } from "./Text.props";

export const Text = ({
  size = TextSizeEnum.Body,
  colour = TextColourEnum.Primary,
  as = TextElementEnum.Paragraph,
  truncate = false,
  children,
}: TextProps) => {
  const Element = as;
  // Cut text stays readable on hover; screen readers read it whole anyway.
  const title = truncate ? children : undefined;

  return (
    <Element
      className={styles.root({ size, colour, truncate })}
      title={title}
    >
      {children}
    </Element>
  );
};
