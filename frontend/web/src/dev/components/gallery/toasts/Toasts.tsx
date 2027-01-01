import { Button, createToastQueue, Heading, Stack, Text, ToastRegion } from "@paco/ui";
import { useState } from "react";
import * as styles from "../buttons/Buttons.css";

const toasts = createToastQueue();
const STEP_MS = 600;
const STEP = 10;
const FULL = 100;

export const Toasts = () => {
  const [last, setLast] = useState("none");

  const showError = () => {
    toasts.show({
      kind: "error",
      title: "The ZIP could not be prepared",
      description: "The server has no room left for it. Nothing was downloaded.",
      actions: [{ label: "Try again", onPress: () => setLast("Try again") }],
    });
  };

  const showWarning = () => {
    toasts.show({
      kind: "warning",
      title: "2 of 14 files were skipped",
      description: "They are larger than the space left:",
      list: ["“Backup laptop.zip”, 8.1 GB", "“Holidays.mov”, 3.2 GB"],
    });
  };

  const showSuccess = () => {
    toasts.show({
      kind: "success",
      title: "11 files uploaded to Holidays 2026",
      actions: [{ label: "Open Holidays 2026", onPress: () => setLast("Open") }],
    });
  };

  const showInfo = () => {
    toasts.show({ kind: "info", title: "3 items moved to Dolomites", duration: 3 });
  };

  const showProgress = () => {
    const id = toasts.show({
      kind: "info",
      title: "Preparing a ZIP of 3 items",
      progress: 0,
      progressText: "0%",
      description: "The download starts by itself when it is ready.",
      actions: [{ label: "Cancel", onPress: () => toasts.close(id) }],
      duration: null,
    });
    let progress = 0;
    const timer = window.setInterval(() => {
      progress += STEP;
      toasts.update(id, { progress, progressText: `${progress}%` });
      if (progress >= FULL) {
        window.clearInterval(timer);
        toasts.update(id, { title: "The ZIP is ready", actions: [] });
      }
    }, STEP_MS);
  };

  return (
    <Stack gap={6}>
      <Heading level={2}>
        Toasts
      </Heading>

      <div className={styles.row}>
        <Button kind="tertiary" onPress={showError}>Error</Button>
        <Button kind="tertiary" onPress={showWarning}>Warning</Button>
        <Button kind="tertiary" onPress={showSuccess}>Success</Button>
        <Button kind="tertiary" onPress={showInfo}>Info, 3 seconds</Button>
        <Button kind="tertiary" onPress={showProgress}>Progress</Button>
      </div>

      <Text>{`Last action: ${last}`}</Text>

      <ToastRegion queue={toasts} closeLabel="Close" moreLabel={(count) => `+${count} more`} data-testid="toasts" />
    </Stack>
  );
};
