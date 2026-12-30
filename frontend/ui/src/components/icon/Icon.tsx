import * as styles from "./Icon.css";
import { IconSizeEnum } from "./Icon.enums";
import type { IconProps } from "./Icon.props";
import { ICON_PATHS } from "./Icon.paths";

// The drawing grid of every icon; the line width per size lives in Icon.css.ts.
const VIEW_BOX = "0 0 24 24";

// Decorative: the control around the icon carries the accessible name. It takes the colour of its text.
export const Icon = ({ name, size = IconSizeEnum.Sm }: IconProps) => (
  <svg
    className={styles.root({ size })}
    viewBox={VIEW_BOX}
    fill="none"
    stroke="currentColor"
    strokeLinecap="square"
    aria-hidden="true"
    focusable="false"
  >
    {ICON_PATHS[name].map((path) =>
      <path
        key={path}
        d={path}
      />
    )}
  </svg>
);
