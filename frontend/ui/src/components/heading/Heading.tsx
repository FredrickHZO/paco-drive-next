import * as styles from "./Heading.css";
import { HeadingLevelEnum, HeadingSizeEnum } from "./Heading.enums";
import type { HeadingProps } from "./Heading.props";

const SIZE_BY_LEVEL: Record<HeadingLevelEnum, HeadingSizeEnum> = {
  [HeadingLevelEnum.H1]: HeadingSizeEnum.PageTitle,
  [HeadingLevelEnum.H2]: HeadingSizeEnum.Section,
  [HeadingLevelEnum.H3]: HeadingSizeEnum.Subsection,
  [HeadingLevelEnum.H4]: HeadingSizeEnum.Subsection,
  [HeadingLevelEnum.H5]: HeadingSizeEnum.Subsection,
  [HeadingLevelEnum.H6]: HeadingSizeEnum.Subsection,
};

export const Heading = ({ level, size, children }: HeadingProps) => {
  const Element = level;
  const shownSize = size ?? SIZE_BY_LEVEL[level];

  return (
    <Element className={styles.root({ size: shownSize })}>
      {children}
    </Element>
  );
};
