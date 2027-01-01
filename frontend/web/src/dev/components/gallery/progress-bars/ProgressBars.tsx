import { Heading, ProgressBar, Stack } from "@paco/ui";

export const ProgressBars = () => (
  <Stack gap={6}>
    <Heading level={2}>
      Progress bars
    </Heading>

    <ProgressBar value={42} />
    <ProgressBar
      value={34}
      label="Preparing the archive"
      valueText="34%"
    />
    <ProgressBar
      isIndeterminate
      label="Waiting for the server"
    />
    <ProgressBar
      value={70}
      size="md"
      valueText="7 of 10"
    />
  </Stack>
);
