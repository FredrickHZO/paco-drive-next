import { AppFrame, AppHeader, Button, EmptyState, StatusPage, Text } from "@paco/ui";

// An empty state and a status page, for the owner to try. A development page, in English.
export const StatusDemoPage = () => (
  <AppFrame>
    <AppFrame.Header>
      <AppHeader brand={<Text as="span">Paco Drive</Text>} />
    </AppFrame.Header>

    <AppFrame.Content>
      <StatusPage
        icon="warning"
        title="Something went wrong"
        detail="Support code: req_7f3a91"
        actions={<Button>Try again</Button>}
        data-testid="status"
      >
        The page could not be loaded. Trying again usually helps; if it keeps happening, give this code to whoever runs
        the server.
      </StatusPage>

      <EmptyState icon="folder" title="This folder is empty" action={<Button kind="tertiary" icon="upload">Upload</Button>} data-testid="empty">
        Drop files or folders here, or upload them from your device.
      </EmptyState>
    </AppFrame.Content>
  </AppFrame>
);
