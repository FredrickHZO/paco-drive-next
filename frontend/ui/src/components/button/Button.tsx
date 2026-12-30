import { Button as AriaButton } from "react-aria-components";
import { Icon } from "../icon/Icon";
import { Spinner } from "../spinner/Spinner";
import * as styles from "./Button.css";
import { ButtonKindEnum, ButtonSizeEnum } from "./Button.enums";
import type { ButtonProps } from "./Button.props";

export const Button = ({ kind = ButtonKindEnum.Primary, size = ButtonSizeEnum.Lg, icon, children, ...props }: ButtonProps) => (
  <AriaButton
    {...props}
    className={styles.root({ kind, size })}
  >
    {({ isPending }) =>
      <>
        {children}

        {isPending &&
          <span className={styles.icon}>
            <Spinner />
          </span>
        }

        {!isPending && icon !== undefined &&
          <span className={styles.icon}>
            <Icon name={icon} />
          </span>
        }
      </>
    }
  </AriaButton>
);
