import { Heading, HeadingLevelEnum, Spinner, Stack } from "@paco/ui";

export const Spinners = () => (
  <Stack gap={6}>
    <Heading level={HeadingLevelEnum.H2}>
      Spinner
    </Heading>

    <Spinner />
  </Stack>
);
