import {
  Button,
  ButtonKindEnum,
  ButtonSizeEnum,
  Heading,
  Stack,
  Text,
} from "@paco/ui";
import { ButtonBehaviour } from "../button-behaviour/ButtonBehaviour";
import * as styles from "./Buttons.css";

export const Buttons = () => (
  <Stack gap={6}>
    <Heading level={2}>
      Buttons
    </Heading>

    <ButtonBehaviour />

    {Object.values(ButtonKindEnum).map((kind) =>
      <Stack
        key={kind}
        gap={3}
      >
        <Text
          size="label"
          tone="secondary"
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
            icon="upload"
          >
            With icon
          </Button>

          <Button
            kind={kind}
            icon="upload"
            isPending
          >
            Pending
          </Button>

          <Button
            kind={kind}
            icon="upload"
            isDisabled
          >
            Disabled
          </Button>

          {Object.values(ButtonSizeEnum).map((size) =>
            <Button
              key={size}
              kind={kind}
              size={size}
              icon="more"
              label="More actions"
            />
          )}

          <Button
            kind={kind}
            icon="close"
            label="Close"
            isPending
          />

          <Button
            kind={kind}
            icon="close"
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
