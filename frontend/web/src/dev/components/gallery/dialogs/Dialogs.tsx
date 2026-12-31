import { Button, ButtonKindEnum, ButtonSizeEnum, Dialog, DialogSizeEnum, Heading, HeadingLevelEnum, SpaceEnum, Stack, Text, TextField } from "@paco/ui";
import { type FormEvent, useState } from "react";
import * as styles from "../buttons/Buttons.css";

const WAIT_MS = 2000;
const LINES = Array.from({ length: 30 }, (_, index) => `"Notes: day ${index + 1}.txt" → "Notes_ day ${index + 1}.txt"`);

export const Dialogs = () => {
  const [open, setOpen] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [renamed, setRenamed] = useState(0);
  const [name, setName] = useState<string | null>("Holidays 2026");
  const [nameErrors, setNameErrors] = useState<string[]>([]);

  const close = () => {
    setOpen(null);
    setIsDeleting(false);
  };

  const remove = () => {
    setIsDeleting(true);
    window.setTimeout(close, WAIT_MS);
  };

  const rename = (event: FormEvent) => {
    event.preventDefault();
    if (name === null || name === "") {
      setNameErrors(["Write a name"]);
      return;
    }
    setNameErrors([]);
    setRenamed((count) => count + 1);
    close();
  };

  return (
    <Stack gap={SpaceEnum.Step06}>
      <Heading level={HeadingLevelEnum.H2}>
        Dialogs
      </Heading>

      <div className={styles.row}>
        <Button onPress={() => setOpen("sm")}>Small: confirm</Button>
        <Button onPress={() => setOpen("md")}>Medium: form</Button>
        <Button onPress={() => setOpen("lg")}>Large: long content</Button>
      </div>

      <Text>{`Renamed ${renamed} times (Enter in the field submits)`}</Text>

      <Dialog isOpen={open === "sm"} onClose={close} size={DialogSizeEnum.Sm}>
        <Dialog.Header title="Delete for good?" context="Holidays 2026" closeLabel="Close" />
        <Dialog.Body>
          <Text>It cannot be restored.</Text>
        </Dialog.Body>
        <Dialog.Actions>
          <Button kind={ButtonKindEnum.Secondary} size={ButtonSizeEnum.Lg} onPress={close} isDisabled={isDeleting} autoFocus>Cancel</Button>
          <Button kind={ButtonKindEnum.Danger} size={ButtonSizeEnum.Lg} onPress={remove} isPending={isDeleting}>Delete</Button>
        </Dialog.Actions>
      </Dialog>

      <Dialog isOpen={open === "md"} onClose={close}>
        <Dialog.Header title="Rename" context="Holidays 2026" closeLabel="Close" />
        <form onSubmit={rename}>
          <Dialog.Body>
            <TextField label="Name" value={name} onChange={setName} isRequired marking="required" isInvalid={nameErrors.length > 0} errors={nameErrors} autoFocus />
          </Dialog.Body>
          <Dialog.Actions>
            <Button kind={ButtonKindEnum.Secondary} size={ButtonSizeEnum.Lg} onPress={close}>Cancel</Button>
            <Button size={ButtonSizeEnum.Lg} type="submit">Rename</Button>
          </Dialog.Actions>
        </form>
      </Dialog>

      <Dialog isOpen={open === "lg"} onClose={close} size={DialogSizeEnum.Lg}>
        <Dialog.Header title="30 names were changed" closeLabel="Close" />
        <Dialog.Body>
          <Stack gap={SpaceEnum.Step03}>
            {LINES.map((line) => <Text key={line}>{line}</Text>)}
          </Stack>
        </Dialog.Body>
        <Dialog.Actions>
          <Button kind={ButtonKindEnum.Secondary} size={ButtonSizeEnum.Lg} onPress={close}>Close</Button>
          <Button size={ButtonSizeEnum.Lg} onPress={close}>Open the folder</Button>
        </Dialog.Actions>
      </Dialog>
    </Stack>
  );
};
