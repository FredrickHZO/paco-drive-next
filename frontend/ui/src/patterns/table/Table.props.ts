import type { ReactNode, Ref } from "react";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";

export type TableSortDirection = "ascending" | "descending";

/** The column the rows are sorted by, and which way. */
export interface TableSort<K extends string = string> {
  column: K;
  direction: TableSortDirection;
}

/** "none": rows are not chosen; "single": one at a time; "multiple": several, with a checkbox that chooses all. */
export type TableSelectionMode = "none" | "single" | "multiple";

export type TableColumnAlign = "start" | "end";

/**
 * How much a column matters: "primary", the values that name a row; "secondary", the others; "optional", what the
 * table may leave out. When the table is narrow its rows become two lines, the primary values on the first and the
 * secondary ones, in gray, on the second, and the optional columns go.
 */
export type TableColumnImportance = "primary" | "secondary" | "optional";

/**
 * One column: what it shows and how its values read. Its id may be typed, such as `TableColumn<"name" | "size">`,
 * so renderCell and the sort know every column by name.
 */
export interface TableColumn<K extends string = string> {
  /** Names the column in the table's sort and in renderCell; unique among the table's columns and rows. */
  id: K;
  /** The header's text; none for a column such as the rows' controls. */
  label?: LabelText;
  /** The column that names each row: one per table. By default the first column that is not the actions'. */
  isRowName?: boolean;
  /** "primary" for the column that names the row, "secondary" for the others by default. */
  importance?: TableColumnImportance;
  /**
   * Holds the row's controls, such as its menu: one such column per table, whose cell may hold several; a Button in
   * a cell takes the small size by itself. When the table is narrow it sits at the end of the row, over both lines,
   * whatever importance says. Off by default.
   */
  isActions?: boolean;
  /** A click on the header sorts by it, through the table's onSortChange. Off by default. */
  isSortable?: boolean;
  /** "start" by default; "end" for figures, so they line up. */
  align?: TableColumnAlign;
  /** Figures, such as amounts and dates: Plex Mono, aligned at the end whatever align says. Off by default. */
  isNumeric?: boolean;
  /** A CSS length, such as "160px" or "20%". Columns without one share the room left. */
  width?: string;
  /** Wrap or cut, as Truncation says. Cut by default, a row being one line tall, for the header and the cells. */
  isTruncated?: Truncation;
}

/**
 * Rows of the app's own objects, drawn column by column. The table never reads the objects: it asks for each one's
 * id, its cells and its detail.
 */
export interface TableProps<T, K extends string = string> extends DataAttributes {
  /** In the order shown. */
  columns: TableColumn<K>[];
  /** The app's objects, in the order it sorts them. */
  rows: T[];
  /** A row's id, unique among the table's rows and columns: it names the row in the selection. */
  getRowId: (row: T) => string;
  /** What a row shows in a column: text, a Tag, a Menu with its Button…; nothing leaves the cell empty. */
  renderCell: (row: T, column: TableColumn<K>) => ReactNode;
  /**
   * What sits under a row, across every column, such as a message or a progress bar; null, undefined or false for a
   * row with none. A detail is part of its row: it is not chosen, opened or pointed at on its own, while the
   * controls in it work as anywhere.
   */
  renderDetail?: (row: T) => ReactNode;
  /** Where a click or Enter on a row leads, as any library link; nothing for a row that leads nowhere. */
  getRowHref?: (row: T) => string | undefined;
  /** What a click or Enter on a row does, where getRowHref gives it no link. */
  onRowAction?: (row: T) => void;
  /** A row that cannot be chosen or opened, in gray. None by default. */
  isRowDisabled?: (row: T) => boolean;
  /** What shows when there are no rows, such as an EmptyState. Nothing by default. */
  emptyState?: ReactNode;
  /** The order shown, held by the caller, who sorts the rows. Leave it out for a table that is not sorted. */
  sort?: TableSort<K>;
  /** A click on a sortable column: that column ascending, or the other way if it is already sorted by it. */
  onSortChange?: (sort: TableSort<K>) => void;
  /**
   * The sort control's text while the table is not sorted, such as "Sort", where the table is too narrow for its
   * header; give it with sortable columns.
   */
  sortLabel?: LabelText;
  /**
   * The tooltip of the sort control's arrow, which reverses the order, such as "Reverse order"; give it with
   * sortable columns.
   */
  reverseSortLabel?: string;
  /** "none" by default. */
  selectionMode?: TableSelectionMode;
  /** The chosen rows' ids, held by the caller. Leave it out to let the table hold its own, from defaultSelected. */
  selected?: string[];
  /** The rows chosen at first when the table holds its own. None by default. */
  defaultSelected?: string[];
  /**
   * The chosen rows' ids after each change, in the rows' order. Ids the table cannot change here, of rows no longer
   * shown (such as after a filter) or disabled, come first as they were: they are the app's to drop. Choosing one
   * row at a time replaces them.
   */
  onSelectionChange?: (selected: string[]) => void;
  ref?: Ref<HTMLTableElement>;
}

// The table's own parts: in its props file, tagged @internal, and not exported by the library.

/** @internal Where a column's cells go when the table is narrow: the first line, the second, the end, or nowhere. */
export type TableCellPlace = "first" | "second" | "end" | "hidden";

/** @internal A column with its defaults filled in. */
export interface TableColumnSettings {
  id: string;
  label: LabelText | undefined;
  isRowName: boolean;
  isSortable: boolean;
  align: TableColumnAlign;
  isNumeric: boolean;
  width: string | undefined;
  place: TableCellPlace;
  isTruncated: Truncation;
}

/** @internal The props of TableHeaderCell, a part of the table. */
export interface TableHeaderCellProps {
  /** The column, with its defaults. */
  column: TableColumnSettings;
}

/** @internal The props of TableCellContent, a part of the table. */
export interface TableCellContentProps {
  /** The column the cell is in, with its defaults. */
  column: TableColumnSettings;
  children?: ReactNode;
}

/** @internal The props of TableSelectionCheckbox, a part of the table. */
export interface TableSelectionCheckboxProps {
  /** Outside React Aria's table, as in the narrow bar: whether all rows are chosen. Left out, the table's slot says. */
  isSelected?: boolean;
  /** Some rows chosen, not all. */
  isIndeterminate?: boolean;
  onChange?: () => void;
  /** Nothing to choose, such as an empty table. Off by default. */
  isDisabled?: boolean;
  /** Round, where one row at a time is chosen. Off by default. */
  isRound?: boolean;
}

/** @internal The props of TableNarrowBar, a part of the table. */
export interface TableNarrowBarProps {
  columns: TableColumnSettings[];
  /** How many shown rows can be chosen, and how many of them are. */
  choosableCount: number;
  chosenCount: number;
  selectionMode: TableSelectionMode;
  /** Chooses every shown row that can be chosen, or none of them. */
  onChooseAll: (isAll: boolean) => void;
  sort: TableSort | undefined;
  sortLabel: LabelText | undefined;
  reverseSortLabel: string | undefined;
  onSortChange: (sort: TableSort) => void;
}
