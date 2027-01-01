import { OverflowText } from "../../../primitives/internal/overflow-text/OverflowText";
import { Tag } from "../../../primitives/tag/Tag";
import * as styles from "./SelectionTags.css";
import type { SelectionTagsProps } from "./SelectionTags.props";

/** What a multiselect's box shows: the choices as tags, or their count, or the placeholder when there are none. */
export const SelectionTags = ({ chosen, display, chipLimit, placeholder }: SelectionTagsProps) => {
  // The box colours it as a placeholder; one line, as an input's.
  if (chosen.length === 0) {
    return (
      <OverflowText isTruncated>
        {placeholder}
      </OverflowText>
    );
  }

  if (display === "count") {
    return (
      <span className={styles.root}>
        <Tag color="ink">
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
          <Tag color="ink">
            {`+${folded}`}
          </Tag>
        </span>
      }
    </span>
  );
};
