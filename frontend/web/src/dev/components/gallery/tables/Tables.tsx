import {
  Button,
  EmptyState,
  Heading,
  Menu,
  ProgressBar,
  Stack,
  Table,
  type TableColumn,
  type TableSort,
  Tag,
  Text,
} from "@paco/ui";
import { useState } from "react";

interface Item {
  id: string;
  name: string;
  modified: string;
  size: number;
  isFolder?: boolean;
  progress?: number;
}

interface Person {
  id: string;
  name: string;
  role: string;
  isActive: boolean;
}

const ITEMS: Item[] = [
  { id: "a", name: "Holidays 2026", modified: "2026-08-14", size: 0, isFolder: true },
  { id: "b", name: "Sunset at Cala Luna, the long version with every minute of it.mp4", modified: "2026-08-12", size: 1834 },
  { id: "c", name: "Receipts.pdf", modified: "2026-07-02", size: 2 },
  { id: "d", name: "Dolomites.jpg", modified: "2026-06-30", size: 14, progress: 42 },
];

const PEOPLE: Person[] = [
  { id: "giulia", name: "Giulia", role: "Administrator", isActive: true },
  { id: "marco", name: "Marco", role: "Member", isActive: false },
];

type FileColumn = "name" | "modified" | "size" | "menu";

const FILE_COLUMNS: TableColumn<FileColumn>[] = [
  { id: "name", label: "Name", isRowName: true, isSortable: true },
  { id: "modified", label: "Modified", isSortable: true, isNumeric: true, width: "160px" },
  { id: "size", label: "Size", isSortable: true, isNumeric: true, width: "120px" },
  { id: "menu", isActions: true, width: "64px" },
];

const PEOPLE_COLUMNS: TableColumn[] = [
  { id: "name", label: "Name", isRowName: true },
  { id: "role", label: "Role" },
  { id: "state", label: "State", importance: "optional" },
];

const EMPTY_COLUMNS: TableColumn[] = [
  { id: "name", label: "Name", isRowName: true },
  { id: "size", label: "Size", isNumeric: true },
];

const NO_ITEMS: Item[] = [];

const sorted = (items: Item[], sort: TableSort<FileColumn>) => {
  const factor = sort.direction === "ascending" ? 1 : -1;
  const key = sort.column === "menu" ? "name" : sort.column;
  return [...items].sort((left, right) => String(left[key]).localeCompare(String(right[key]), "en", { numeric: true }) * factor);
};

export const Tables = () => {
  const [sort, setSort] = useState<TableSort<FileColumn>>({ column: "name", direction: "ascending" });
  const [selected, setSelected] = useState<string[]>(["c"]);
  const [last, setLast] = useState("none");

  const fileCell = (item: Item, column: TableColumn<FileColumn>) => {
    switch (column.id) {
      case "name":
        return item.name;
      case "modified":
        return item.modified;
      case "size":
        return item.isFolder ? "—" : `${item.size} MB`;
      case "menu":
        return (
          <Menu trigger={<Button kind="ghost" icon="more" label="Actions" />}>
            <Menu.Item icon="rename" onAction={() => setLast(`Rename ${item.name}`)}>Rename</Menu.Item>
            <Menu.Item icon="trash" kind="danger" onAction={() => setLast(`Trash ${item.name}`)}>Move to trash</Menu.Item>
          </Menu>
        );
    }
  };

  const personCell = (person: Person, column: TableColumn) => {
    switch (column.id) {
      case "name":
        return person.name;
      case "role":
        return person.role;
      default:
        return person.isActive ? <Tag color="green">Active</Tag> : <Tag>Disabled</Tag>;
    }
  };

  return (
    <Stack gap={6}>
      <Heading level={2}>
        Tables
      </Heading>

      <Text>
        Dolomites.jpg has a detail with a progress bar at 42%. Receipts.pdf is chosen.
      </Text>

      <Table
        columns={FILE_COLUMNS}
        rows={sorted(ITEMS, sort)}
        getRowId={(item) => item.id}
        renderCell={fileCell}
        renderDetail={(item) => item.progress === undefined ? null : <ProgressBar value={item.progress} />}
        onRowAction={(item) => setLast(`Open ${item.name}`)}
        sort={sort}
        onSortChange={setSort}
        sortLabel="Sort"
        reverseSortLabel="Reverse order"
        selectionMode="multiple"
        selected={selected}
        onSelectionChange={setSelected}
      />

      <Text>{`Selected: ${selected.join(", ") || "none"} · last action: ${last}`}</Text>

      <Table
        columns={PEOPLE_COLUMNS}
        rows={PEOPLE}
        getRowId={(person) => person.id}
        renderCell={personCell}
        isRowDisabled={(person) => !person.isActive}
        selectionMode="single"
      />

      <Table
        columns={EMPTY_COLUMNS}
        rows={NO_ITEMS}
        getRowId={(item) => item.id}
        renderCell={(item) => item.name}
        emptyState={<EmptyState icon="folder" title="Nothing here yet">Add something to see it here.</EmptyState>}
      />
    </Stack>
  );
};
