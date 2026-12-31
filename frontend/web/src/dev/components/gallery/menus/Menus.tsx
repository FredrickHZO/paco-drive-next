import { Button, ButtonKindEnum, Heading, HeadingLevelEnum, IconNameEnum, Menu, SpaceEnum, Stack, Text } from "@paco/ui";
import { useState } from "react";
import * as styles from "../buttons/Buttons.css";

export const Menus = () => {
  const [last, setLast] = useState("none");

  return (
    <Stack gap={SpaceEnum.Step06}>
      <Heading level={HeadingLevelEnum.H2}>
        Menus
      </Heading>

      <div className={styles.row}>
        <Menu trigger={<Button kind={ButtonKindEnum.Ghost} icon={IconNameEnum.More} label="Actions" />}>
          <Menu.Item icon={IconNameEnum.Download} onAction={() => setLast("Download")}>Download</Menu.Item>
          <Menu.Item icon={IconNameEnum.Link} onAction={() => setLast("Share link")}>Share link</Menu.Item>
          <Menu.Item icon={IconNameEnum.Rename} shortcut="F2" onAction={() => setLast("Rename")}>Rename</Menu.Item>
          <Menu.Item icon={IconNameEnum.Move} onAction={() => setLast("Move")}>Move</Menu.Item>
          <Menu.Item icon={IconNameEnum.Copy} isDisabled onAction={() => setLast("Copy")}>Copy (disabled)</Menu.Item>
          <Menu.Separator />
          <Menu.Item icon={IconNameEnum.Trash} shortcut="Del" isDanger onAction={() => setLast("Move to trash")}>Move to trash</Menu.Item>
        </Menu>

        <Menu trigger={<Button kind={ButtonKindEnum.Secondary}>Long items</Button>}>
          <Menu.Item onAction={() => setLast("Short")}>Short</Menu.Item>
          <Menu.Item icon={IconNameEnum.Move} shortcut="Ctrl+M" onAction={() => setLast("Long")}>An item with a text much longer than the widest a menu may be</Menu.Item>
        </Menu>
      </div>

      <Text>{`Last action: ${last}`}</Text>
    </Stack>
  );
};
