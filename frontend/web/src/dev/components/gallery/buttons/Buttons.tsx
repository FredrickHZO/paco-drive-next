import {
  Button,
  ButtonKindEnum,
  ButtonSizeEnum,
  Heading,
  HeadingLevelEnum,
  IconNameEnum,
  SpaceEnum,
  Stack,
  Text,
  TextColourEnum,
  TextSizeEnum,
} from "@paco/ui";
import { ButtonBehaviour } from "../button-behaviour/ButtonBehaviour";
import * as styles from "./Buttons.css";

export const Buttons = () => (
  <Stack gap={SpaceEnum.Step06}>
    <Heading level={HeadingLevelEnum.H2}>
      Buttons
    </Heading>

    <ButtonBehaviour />

    {Object.values(ButtonKindEnum).map((kind) =>
      <Stack
        key={kind}
        gap={SpaceEnum.Step03}
      >
        <Text
          size={TextSizeEnum.Label}
          colour={TextColourEnum.Secondary}
        >
          {kind}
        </Text>

        <div className={styles.row}>
          {Object.values(ButtonSizeEnum).map((size) =>
            <Button
              key={size}
              kind={kind}
              size={size}
            >
              {`Upload ${size}`}
            </Button>
          )}

          <Button
            kind={kind}
            icon={IconNameEnum.Upload}
          >
            With icon
          </Button>

          <Button
            kind={kind}
            icon={IconNameEnum.Upload}
            isPending
          >
            Pending
          </Button>

          <Button
            kind={kind}
            icon={IconNameEnum.Upload}
            isDisabled
          >
            Disabled
          </Button>

          {Object.values(ButtonSizeEnum).map((size) =>
            <Button
              key={size}
              kind={kind}
              size={size}
              icon={IconNameEnum.More}
              label="More actions"
            />
          )}

          <Button
            kind={kind}
            icon={IconNameEnum.Close}
            label="Close"
            isPending
          />

          <Button
            kind={kind}
            icon={IconNameEnum.Close}
            label="Close"
            isDisabled
          />

          <div className={styles.narrow}>
            <Button kind={kind}>
              Download everything as ZIP
            </Button>
          </div>
        </div>
      </Stack>
    )}
  </Stack>
);
