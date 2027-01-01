import { Button, Dialog, Heading, Stack, Text, TextField } from "@paco/ui";
import { useState } from "react";
import * as styles from "../buttons/Buttons.css";

const WAIT_MS = 2000;
const LINES = Array.from({ length: 30 }, (_, index) => `"Notes: day ${index + 1}.txt" → "Notes_ day ${index + 1}.txt"`);

export const Dialogs = () => {
  const [open, setOpen] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [renamed, setRenamed] = useState(0);
  const [isRenaming, setIsRenaming] = useState(false);
  const [name, setName] = useState("Holidays 2026");
  const [nameErrors, setNameErrors] = useState<string[]>([]);

  const close = () => {
    setOpen(null);
    setIsDeleting(false);
    setIsRenaming(false);
  };

  const remove = () => {
    setIsDeleting(true);
    window.setTimeout(close, WAIT_MS);
  };

  const rename = () => {
    if (name === "") {
      setNameErrors(["Write a name"]);
      return;
    }
    setNameErrors([]);
    setIsRenaming(true);
    setRenamed((count) => count + 1);
    window.setTimeout(close, WAIT_MS);
  };

  return (
    <Stack gap={6}>
      <Heading level={2}>
        Dialogs
      </Heading>

      <div className={styles.row}>
        <Button onPress={() => setOpen("sm")}>Small: confirm</Button>
        <Button onPress={() => setOpen("md")}>Medium: form</Button>
        <Button onPress={() => setOpen("lg")}>Large: long content</Button>
      </div>

      <Text>{`Renamed ${renamed} times (Enter in the field submits)`}</Text>

      <Dialog isOpen={open === "sm"} onClose={close} size="sm" isPending={isDeleting} data-testid="confirm">
        <Dialog.Header title="Delete for good?" context="Holidays 2026" closeLabel="Close" />
        <Dialog.Body>
          <Text>It cannot be restored.</Text>
        </Dialog.Body>
        <Dialog.Actions>
          <Button kind="secondary" size="lg" onPress={close} isDisabled={isDeleting} autoFocus>Cancel</Button>
          <Button kind="danger" size="lg" onPress={remove} isPending={isDeleting}>Delete</Button>
        </Dialog.Actions>
      </Dialog>

      <Dialog isOpen={open === "md"} onClose={close} onSubmit={rename} isPending={isRenaming}>
        <Dialog.Header title="Rename" context="Holidays 2026" closeLabel="Close" />
        <Dialog.Body>
            <TextField label="Name" value={name} onChange={setName} isRequired errors={nameErrors} autoFocus />
        </Dialog.Body>
        <Dialog.Actions>
            <Button kind="secondary" size="lg" onPress={close}>Cancel</Button>
            <Button size="lg" type="submit" isPending={isRenaming}>Rename</Button>
        </Dialog.Actions>
      </Dialog>

      <Dialog isOpen={open === "lg"} onClose={close} size="lg">
        <Dialog.Header title="30 names were changed" closeLabel="Close" />
        <Dialog.Body>
          <Stack gap={3}>
            {LINES.map((line) => <Text key={line}>{line}</Text>)}
          </Stack>
        </Dialog.Body>
        <Dialog.Actions>
          <Button kind="secondary" size="lg" onPress={close}>Close</Button>
          <Button size="lg" onPress={close}>Open the folder</Button>
        </Dialog.Actions>
      </Dialog>
    </Stack>
  );
};
