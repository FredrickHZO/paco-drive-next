import { assignInlineVars } from "@vanilla-extract/dynamic";
import { Radio, RadioGroup } from "react-aria-components";
import { IconNameEnum } from "../../primitives/icon/Icon.enums";
import { Icon } from "../../primitives/icon/Icon";
import { FieldLabel } from "../internal/field-label/FieldLabel";
import { FieldMessages } from "../internal/field-messages/FieldMessages";
import * as styles from "./SwatchPicker.css";
import type { SwatchPickerProps } from "./SwatchPicker.props";

// One colour out of several, as tiles. A radio group underneath, so the arrow keys move the choice.
export const SwatchPicker = ({ label, helpText, options, ...props }: SwatchPickerProps) => (
  <RadioGroup
    {...props}
    orientation="horizontal"
    className={styles.root}
  >
    {label !== undefined &&
      <FieldLabel
        label={label}
        marking="none"
      />
    }

    <div className={styles.tiles}>
      {options.map((option) =>
        <Radio
          key={option.value}
          value={option.value}
          className={styles.tile}
        >
          <span
            className={styles.swatch}
            style={assignInlineVars({
              [styles.colourVar]: option.colour,
              [styles.highlightVar]: option.highlight,
            })}
          >
            <span className={styles.swatchColour} />

            <span className={styles.swatchHighlight} />
          </span>

          {option.label}

          <span className={styles.tick}>
            <Icon name={IconNameEnum.Check} />
          </span>
        </Radio>
      )}
    </div>

    <FieldMessages helpText={helpText} />
  </RadioGroup>
);
