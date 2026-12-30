import { useState } from "react";
import {
  Button,
  ButtonKindEnum,
  IconNameEnum,
  SpaceEnum,
  Stack,
  Text,
  TextColourEnum,
  TextSizeEnum,
} from "@paco/ui";
import * as styles from "../buttons/Buttons.css";

const FAKE_SERVER_MS = 2000;

export const ButtonBehaviour = () => {
  const [presses, setPresses] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [saves, setSaves] = useState(0);

  const save = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaves((count) => count + 1);
    }, FAKE_SERVER_MS);
  };

  return (
    <Stack gap={SpaceEnum.Step03}>
      <Text
        size={TextSizeEnum.Label}
        colour={TextColourEnum.Secondary}
      >
        Behaviour: press with the mouse, or Tab to a button and press Enter or Space
      </Text>

      <div className={styles.row}>
        <Button onPress={() => setPresses((count) => count + 1)}>
          Press me
        </Button>

        <Button
          kind={ButtonKindEnum.Tertiary}
          icon={IconNameEnum.Check}
          isPending={isSaving}
          onPress={save}
        >
          Save, waits 2 seconds
        </Button>

        <Button
          kind={ButtonKindEnum.Ghost}
          isDisabled
          onPress={() => setPresses(0)}
        >
          Disabled: never fires
        </Button>
      </div>

      <Text>
        {`Pressed ${presses} times · saved ${saves} times`}
      </Text>
    </Stack>
  );
};
