import { Tooltip as AriaTooltip, TooltipTrigger } from "react-aria-components";
import * as styles from "./Tooltip.css";
import type { TooltipProps } from "./Tooltip.props";

// The gap between the control and the tooltip, in px: space 03. React Aria takes numbers, not tokens.
const OFFSET = 8;
// Quick enough to feel immediate, slow enough not to flash when the pointer only passes over.
const OPEN_DELAY_MS = 100;
const CLOSE_DELAY_MS = 0;

export const Tooltip = ({ label, children }: TooltipProps) => (
  <TooltipTrigger
    delay={OPEN_DELAY_MS}
    closeDelay={CLOSE_DELAY_MS}
  >
    {children}

    <AriaTooltip
      className={styles.root}
      placement="bottom"
      offset={OFFSET}
    >
      {label}
    </AriaTooltip>
  </TooltipTrigger>
);
