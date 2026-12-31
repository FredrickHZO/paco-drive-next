import { ColourEnum } from "../../../foundations/colour.enums";
import { Tag } from "../../../primitives/tag/Tag";
import * as styles from "./SelectionTags.css";
import type { SelectionTagsProps } from "./SelectionTags.props";

// What a multiselect's box shows: the choices as tags, or their count, or the placeholder when there are none.
export const SelectionTags = ({ chosen, display, chipLimit, placeholder }: SelectionTagsProps) => {
  // The box colours it as a placeholder.
  if (chosen.length === 0) {
    return placeholder;
  }

  if (display === "count") {
    return (
      <span className={styles.root}>
        <Tag colour={ColourEnum.Ink}>
          {String(chosen.length)}
        </Tag>
      </span>
    );
  }

  const shown = chosen.slice(0, chipLimit);
  const folded = chosen.length - shown.length;

  return (
    <span className={styles.root}>
      {shown.map((option) =>
        <span
          key={option.value}
          className={styles.chip}
        >
          <Tag>
            {option.label}
          </Tag>
        </span>
      )}

      {folded > 0 &&
        <span className={styles.more}>
          <Tag colour={ColourEnum.Ink}>
            {`+${folded}`}
          </Tag>
        </span>
      }
    </span>
  );
};
