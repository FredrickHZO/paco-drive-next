import { AppFrame, AppHeader, NumberField, SaveBar, type SaveBarStatus, SettingsRow, Switch, Text } from "@paco/ui";
import { useState } from "react";

const SAVE_MS = 1500;
const SAVED = 60;
const TOO_LOW = 0;

// Settings rows and the save bar through its four states, for the owner to try. A development page, in English.
export const SettingsPage = () => {
  const [days, setDays] = useState<number | null>(SAVED);
  const [isVisible, setIsVisible] = useState(false);
  const [status, setStatus] = useState<SaveBarStatus>("unsaved");

  const change = (value: number | null) => {
    setDays(value);
    setIsVisible(true);
    setStatus("unsaved");
  };

  const save = () => {
    setStatus("saving");
    window.setTimeout(() => setStatus(days === TOO_LOW ? "error" : "saved"), SAVE_MS);
  };

  const messages: Record<SaveBarStatus, string> = {
    unsaved: "Unsaved changes: trash",
    saving: "Saving…",
    saved: "✓ Changes saved",
    error: "Not saved: keep deleted items for at least 1 day.",
  };

  return (
    <AppFrame>
      <AppFrame.Header>
        <AppHeader brand={<Text as="span">Paco Drive</Text>} />
      </AppFrame.Header>

      <AppFrame.Content>
        <SettingsRow data-testid="row">
          <SettingsRow.Text title="Trash">
            How long deleted items stay in the trash before they are deleted for good. Set 0 to see the error.
          </SettingsRow.Text>
          <SettingsRow.Controls>
            <NumberField label="Keep deleted items for" unit="days" value={days} onChange={change} />
          </SettingsRow.Controls>
        </SettingsRow>

        <SettingsRow>
          <SettingsRow.Text title="Hidden files">Show the files whose names start with a dot.</SettingsRow.Text>
          <SettingsRow.Controls>
            <Switch>Show hidden files</Switch>
          </SettingsRow.Controls>
        </SettingsRow>

        {isVisible &&
          <SaveBar
            status={status}
            message={messages[status]}
            discardLabel="Discard"
            saveLabel="Save changes"
            onDiscard={() => setIsVisible(false)}
            onSave={save}
            onSavedDone={() => setIsVisible(false)}
            data-testid="save-bar"
          />
        }
      </AppFrame.Content>
    </AppFrame>
  );
};
