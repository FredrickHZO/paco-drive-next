import { Heading, HeadingLevelEnum, SpaceEnum, Spinner, Stack } from "@paco/ui";

export const Spinners = () => (
  <Stack gap={SpaceEnum.Step06}>
    <Heading level={HeadingLevelEnum.H2}>
      Spinner
    </Heading>

    <Spinner />
  </Stack>
);
