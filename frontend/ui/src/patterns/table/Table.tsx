import { assignInlineVars } from "@vanilla-extract/dynamic";
import { useState } from "react";
import {
  Table as AriaTable,
  Cell,
  Checkbox,
  Column,
  Row,
  type Selection,
  type SortDescriptor,
  TableBody,
  TableHeader,
} from "react-aria-components";
import { Button } from "../../components/button/Button";
import { ButtonSizeContext } from "../../components/button/Button.context";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import { Menu } from "../menu/Menu";
import * as styles from "./Table.css";
import type {
  TableCellContentProps,
  TableColumn,
  TableColumnSettings,
  TableHeaderCellProps,
  TableNarrowBarProps,
  TableProps,
  TableSelectionCheckboxProps,
  TableSortDirection,
} from "./Table.props";
import { columnSettings, SELECTION_COLUMN_ID, tableColumnSettings, tableEntries } from "./Table.state";

const AUTO_WIDTH = "auto";
const SELECTION_SLOT = "selection";
// A button in a 48px row, such as the row's menu, fits with room above and below.
const ROW_BUTTON_SIZE = "sm";
const NEVER_DISABLED = () => false;

/** A header cell; sortable, it shows its arrow while sorted, and a faint one while pointed at. */
const TableHeaderCell = ({ column }: TableHeaderCellProps) => (
  <Column
    id={column.id}
    isRowHeader={column.isRowName}
    allowsSorting={column.isSortable}
    className={styles.headerCell({ align: column.align, isSortable: column.isSortable })}
    style={assignInlineVars({ [styles.widthVar]: column.width ?? AUTO_WIDTH })}
  >
    {({ sortDirection }) =>
      <span className={styles.headerContent({ align: column.align })}>
        <OverflowText isTruncated={column.isTruncated}>
          {column.label}
        </OverflowText>

        {column.isSortable &&
          <span className={styles.headerArrow({ isSorted: sortDirection !== undefined })}>
            <Icon
              name={sortDirection === "descending" ? "arrow-down" : "arrow-up"}
              size="sm"
            />
          </span>
        }
      </span>
    }
  </Column>
);

/** What a cell holds, in its column's alignment and type; the cell lays itself out from its classes. */
const TableCellContent = ({ column, children }: TableCellContentProps) => (
  <span className={styles.cellContent({ align: column.align, isNumeric: column.isNumeric, place: column.place })}>
    <ButtonSizeContext value={ROW_BUTTON_SIZE}>
      <OverflowText isTruncated={column.isTruncated}>
        {children}
      </OverflowText>
    </ButtonSizeContext>
  </span>
);

/**
 * The checkbox that chooses a row, or all of them: in the table React Aria wires it through its slot; in the narrow
 * bar, which passes onChange, the bar holds it.
 */
const TableSelectionCheckbox = ({
  isSelected,
  isIndeterminate,
  onChange,
  isDisabled,
  isRound = false,
}: TableSelectionCheckboxProps) => (
  <Checkbox
    slot={onChange === undefined ? SELECTION_SLOT : undefined}
    isSelected={isSelected}
    isIndeterminate={isIndeterminate}
    onChange={onChange}
    isDisabled={isDisabled}
    className={styles.checkbox}
  >
    <span className={styles.checkboxBox({ isRound })} />
  </Checkbox>
);

/**
 * Where the table is too narrow for its header, what the header offers: the checkbox that chooses all; the column the
 * rows are sorted by, which opens a menu of every sortable column; and the arrow, which reverses the order. Nothing
 * when there is neither.
 */
const TableNarrowBar = ({
  columns,
  choosableCount,
  chosenCount,
  selectionMode,
  onChooseAll,
  sort,
  sortLabel,
  reverseSortLabel,
  onSortChange,
}: TableNarrowBarProps) => {
  const isMultiple = selectionMode === "multiple";
  const sortable = columns.filter((column) => column.isSortable);

  if (!isMultiple && sortable.length === 0) {
    return null;
  }

  const isAllChosen = choosableCount > 0 && chosenCount === choosableCount;
  const current = sortable.find((column) => column.id === sort?.column);

  // Another column starts ascending, as a click on its header does; the current one stays as it is.
  const sortBy = (id: string) => {
    if (id === sort?.column) {
      return;
    }
    onSortChange({ column: id, direction: "ascending" });
  };

  return (
    <div className={styles.narrowBar}>
      {isMultiple &&
        <TableSelectionCheckbox
          isSelected={isAllChosen}
          isIndeterminate={chosenCount > 0 && !isAllChosen}
          isDisabled={choosableCount === 0}
          onChange={() => onChooseAll(!isAllChosen)}
        />
      }

      {sortable.length > 0 &&
        <span className={styles.narrowSort}>
          <Menu
            trigger={
              <Button
                kind="ghost"
                size="sm"
                icon="chevron-down"
              >
                {current?.label ?? sortLabel ?? ""}
              </Button>
            }
          >
            {sortable.map((column) =>
              <Menu.Item
                key={column.id}
                icon={column.id === sort?.column ? "check" : undefined}
                onAction={() => sortBy(column.id)}
              >
                {column.label ?? ""}
              </Menu.Item>
            )}
          </Menu>

          {sort !== undefined && current !== undefined &&
            <Button
              kind="ghost"
              size="sm"
              icon={sort.direction === "descending" ? "arrow-down" : "arrow-up"}
              label={reverseSortLabel ?? ""}
              onPress={() =>
                onSortChange({
                  column: sort.column,
                  direction: sort.direction === "ascending" ? "descending" : "ascending",
                })
              }
            />
          }
        </span>
      }
    </div>
  );
};

/**
 * Rows of the app's objects, drawn column by column: a header of 48px that sorts, rows of 48px that may be chosen
 * and opened, each with an optional detail under it. Narrow, each row is two lines, as each column's importance says,
 * and the header becomes a bar that chooses all and sorts.
 */
export const Table = <T, K extends string = string>({
  columns,
  rows,
  getRowId,
  renderCell,
  renderDetail,
  getRowHref,
  onRowAction,
  isRowDisabled = NEVER_DISABLED,
  emptyState,
  sort,
  onSortChange,
  sortLabel,
  reverseSortLabel,
  selectionMode = "none",
  selected,
  defaultSelected = [],
  onSelectionChange,
  ref,
  ...data
}: TableProps<T, K>) => {
  // The ids always reach React Aria as a list, so it never holds an "all" that rows added later would join unseen.
  const [ownSelected, setOwnSelected] = useState(defaultSelected);
  const shownSelected = selected ?? ownSelected;

  const settings = tableColumnSettings(columns);
  // renderCell gets the app's own column object back.
  const appColumns = new Map<string, TableColumn<K>>(columns.map((column) => [column.id, column]));
  const renderAppCell = (row: T, id: string) => {
    const column = appColumns.get(id);
    return column === undefined ? null : renderCell(row, column);
  };
  const hasSelection = selectionMode !== "none";
  // The checkboxes' column comes first; the library's own, so it has settings of its own.
  const shownColumns: TableColumnSettings[] = hasSelection
    ? [columnSettings({ id: SELECTION_COLUMN_ID }), ...settings]
    : settings;
  const entries = tableEntries(rows, getRowId, renderDetail);
  const choosableIds = rows.filter((row) => !isRowDisabled(row)).map(getRowId);
  const choosable = new Set(choosableIds);
  // A detail is part of its row: React Aria neither chooses nor focuses it.
  const disabledIds = entries
    .filter((entry) => entry.kind === "detail" || isRowDisabled(entry.row))
    .map((entry) => entry.id);
  // What the person cannot change here stays chosen: rows no longer shown, and disabled ones.
  const kept = shownSelected.filter((id) => !choosable.has(id));
  const chosenNow = new Set(shownSelected);
  const chosenCount = choosableIds.filter((id) => chosenNow.has(id)).length;

  const choose = (ids: string[]) => {
    if (selected === undefined) {
      setOwnSelected(ids);
    }
    onSelectionChange?.(ids);
  };

  // The kept ids first, then the chosen rows in their order. One at a time, a new choice replaces them all.
  const chooseShown = (chosen: string[]) => {
    const isReplacing = selectionMode === "single" && chosen.length > 0;
    choose(isReplacing ? chosen : [...kept, ...chosen]);
  };

  // "all" names every row that can be chosen.
  const changeSelection = (selection: Selection) => {
    chooseShown(selection === "all" ? choosableIds : choosableIds.filter((id) => selection.has(id)));
  };

  const chooseAll = (isAll: boolean) => {
    chooseShown(isAll ? choosableIds : []);
  };

  // The columns' ids are the app's own K: React Aria and the narrow bar hand them back as they got them.
  const sortBy = (column: string, direction: TableSortDirection) => {
    onSortChange?.({ column: column as K, direction });
  };

  return (
    <div className={styles.frame}>
      <TableNarrowBar
        columns={settings}
        choosableCount={choosableIds.length}
        chosenCount={chosenCount}
        selectionMode={selectionMode}
        onChooseAll={chooseAll}
        sort={sort}
        sortLabel={sortLabel}
        reverseSortLabel={reverseSortLabel}
        onSortChange={(next) => sortBy(next.column, next.direction)}
      />

      <AriaTable
        {...data}
        ref={ref}
        sortDescriptor={sort}
        onSortChange={(descriptor: SortDescriptor) => sortBy(String(descriptor.column), descriptor.direction)}
        selectionMode={selectionMode}
        selectionBehavior="toggle"
        selectedKeys={new Set(shownSelected)}
        onSelectionChange={changeSelection}
        disabledKeys={disabledIds}
        disabledBehavior="all"
        className={styles.root}
      >
        <TableHeader
          columns={shownColumns}
          className={styles.header}
        >
          {(column) =>
            column.id === SELECTION_COLUMN_ID
              ? <Column className={styles.selectionHeader}>
                  {selectionMode === "multiple" &&
                    <TableSelectionCheckbox />
                  }
                </Column>
              : <TableHeaderCell column={column} />
          }
        </TableHeader>

        <TableBody
          items={entries}
          // The rows are drawn again with every draw of the table, as the app's functions and columns may be new.
          dependencies={[renderCell, getRowHref, onRowAction, shownColumns]}
          renderEmptyState={emptyState === undefined ? undefined : () => emptyState}
          className={styles.body}
        >
          {(entry) => {
            if (entry.kind === "detail") {
              return (
                <Row
                  id={entry.id}
                  className={styles.row({ isDetail: true, isOpenable: false })}
                >
                  <Cell
                    colSpan={shownColumns.length}
                    className={styles.detailCell}
                  >
                    {entry.detail}
                  </Cell>
                </Row>
              );
            }
            const href = getRowHref?.(entry.row);
            const isOpenable = href !== undefined || onRowAction !== undefined;
            return (
              <Row
                id={entry.id}
                columns={shownColumns}
                href={href}
                // A row with a link leads there; only a row without one runs the action.
                onAction={href !== undefined || onRowAction === undefined ? undefined : () => onRowAction(entry.row)}
                className={styles.row({ isDetail: false, isOpenable })}
              >
                {(column) =>
                  column.id === SELECTION_COLUMN_ID
                    ? <Cell className={styles.selectionCell}>
                        <TableSelectionCheckbox isRound={selectionMode === "single"} />
                      </Cell>
                    : <Cell className={styles.cell}>
                        <TableCellContent column={column}>
                          {renderAppCell(entry.row, column.id)}
                        </TableCellContent>
                      </Cell>
                }
              </Row>
            );
          }}
        </TableBody>
      </AriaTable>
    </div>
  );
};
