import { Button, Heading, Notification, Stack, Text } from "@paco/ui";
import { useState } from "react";

export const Notifications = () => {
  const [isSpaceShown, setIsSpaceShown] = useState(true);
  const [last, setLast] = useState("none");

  return (
    <Stack gap={6}>
      <Heading level={2}>
        Notifications
      </Heading>

      {isSpaceShown &&
        <Notification
          kind="error"
          title="Not enough space."
          actions={[{ label: "Free up space", onPress: () => setLast("Free up space") }]}
          onClose={() => setIsSpaceShown(false)}
          closeLabel="Close"
          data-testid="space"
        >
          Backup laptop.zip needs 8.1 GB; your drive has 2.6 GB left.
        </Notification>
      }

      <Notification kind="warning" title="Storage unreachable.">
        Retrying in 30 seconds; uploads resume where they stopped.
      </Notification>

      <Notification kind="success" title="Folder created as “Holidays 2026 (1)”." onClose={() => setLast("closed")} closeLabel="Close">
        The name was already taken.
      </Notification>

      <Notification kind="info" title="Session ended." actions={[{ label: "Sign in", onPress: () => setLast("Sign in") }]}>
        Your password was changed. Sign in again.
      </Notification>

      <Text>{`Last action: ${last}`}</Text>

      {!isSpaceShown &&
        <Button kind="tertiary" onPress={() => setIsSpaceShown(true)}>Show the error again</Button>
      }
    </Stack>
  );
};
