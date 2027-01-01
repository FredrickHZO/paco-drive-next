import type { ReactNode } from "react";
import type { TableCellPlace, TableColumn, TableColumnImportance, TableColumnSettings } from "./Table.props";

const placeOf = (isActions: boolean, importance: TableColumnImportance): TableCellPlace => {
  if (isActions) {
    return "end";
  }
  switch (importance) {
    case "primary":
      return "first";
    case "secondary":
      return "second";
    case "optional":
      return "hidden";
  }
};

/** A column's settings, with the defaults: the one owner of them, for the header, the cells and the narrow bar. */
export const columnSettings = ({
  id,
  label,
  isRowName = false,
  importance,
  isActions = false,
  isSortable = false,
  align = "start",
  isNumeric = false,
  width,
  isTruncated = true,
}: TableColumn): TableColumnSettings => ({
  id,
  label,
  isRowName,
  isSortable,
  align: isNumeric ? "end" : align,
  isNumeric,
  width,
  place: placeOf(isActions, importance ?? (isRowName ? "primary" : "secondary")),
  isTruncated,
});

/** The columns' settings; with no column naming the rows, the first one that is not the actions' does. */
export const tableColumnSettings = (columns: TableColumn[]) => {
  const hasRowName = columns.some((column) => column.isRowName === true);
  const namer = hasRowName ? undefined : columns.find((column) => column.isActions !== true);
  return columns.map((column) => columnSettings(column === namer ? { ...column, isRowName: true } : column));
};

/** The checkboxes' column, first when rows can be chosen; an id no app column can have. */
export const SELECTION_COLUMN_ID = "\u0000selection";

// A detail row's id: its row's, with a suffix no app id can have.
const DETAIL_SUFFIX = "\u0000detail";

/** One line of the table's body: a row of the app's, or the detail under one. */
export type TableEntry<T> =
  | { id: string; kind: "row"; row: T }
  | { id: string; kind: "detail"; row: T; detail: ReactNode };

const hasNothing = (node: ReactNode) => node === undefined || node === null || node === false;

/** The body's lines, each detail right under its row. */
export const tableEntries = <T>(
  rows: T[],
  getRowId: (row: T) => string,
  renderDetail: ((row: T) => ReactNode) | undefined,
): TableEntry<T>[] =>
  rows.flatMap((row) => {
    const id = getRowId(row);
    const detail = renderDetail?.(row);
    const entry: TableEntry<T> = { id, kind: "row", row };
    if (hasNothing(detail)) {
      return [entry];
    }
    return [entry, { id: `${id}${DETAIL_SUFFIX}`, kind: "detail", row, detail }];
  });
