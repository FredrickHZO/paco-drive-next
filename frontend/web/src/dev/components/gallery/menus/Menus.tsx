import { Button, ButtonKindEnum, Heading, Menu, Stack, Text } from "@paco/ui";
import { useState } from "react";
import * as styles from "../buttons/Buttons.css";

export const Menus = () => {
  const [last, setLast] = useState("none");

  return (
    <Stack gap={6}>
      <Heading level={2}>
        Menus
      </Heading>

      <div className={styles.row}>
        <Menu trigger={<Button kind={ButtonKindEnum.Ghost} icon="more" label="Actions" />}>
          <Menu.Item icon="download" onAction={() => setLast("Download")}>Download</Menu.Item>
          <Menu.Item icon="link" onAction={() => setLast("Share link")}>Share link</Menu.Item>
          <Menu.Item icon="rename" shortcut="F2" onAction={() => setLast("Rename")}>Rename</Menu.Item>
          <Menu.Item icon="move" onAction={() => setLast("Move")}>Move</Menu.Item>
          <Menu.Item icon="copy" isDisabled onAction={() => setLast("Copy")}>Copy (disabled)</Menu.Item>
          <Menu.Separator />
          <Menu.Item icon="trash" shortcut="Del" isDanger onAction={() => setLast("Move to trash")}>Move to trash</Menu.Item>
        </Menu>

        <Menu trigger={<Button kind={ButtonKindEnum.Secondary}>Long items</Button>}>
          <Menu.Item onAction={() => setLast("Short")}>Short</Menu.Item>
          <Menu.Item icon="move" shortcut="Ctrl+M" onAction={() => setLast("Long")}>An item with a text much longer than the widest a menu may be</Menu.Item>
        </Menu>
      </div>

      <Text>{`Last action: ${last}`}</Text>
    </Stack>
  );
};
