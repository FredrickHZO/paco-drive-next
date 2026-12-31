import {
  Button,
  type ButtonKind,
  type ButtonSize,
  Heading,
  Stack,
  Text,
} from "@paco/ui";
import { ButtonBehaviour } from "../button-behaviour/ButtonBehaviour";
import * as styles from "./Buttons.css";

const GUESTS = 4;
const KINDS: ButtonKind[] = ["primary", "secondary", "tertiary", "ghost", "danger", "warning"];
const SIZES: ButtonSize[] = ["lg", "md", "sm"];

export const Buttons = () => (
  <Stack gap={6}>
    <Heading level={2}>
      Buttons
    </Heading>

    <ButtonBehaviour />

    <Stack
      gap={3}
      direction="row"
    >
      <Button data-testid="probe-button">
        Invite {GUESTS}
      </Button>

      <Button
        kind="ghost"
        icon="more"
        label="More"
        data-testid="probe-icon-button"
      />
    </Stack>

    {KINDS.map((kind) =>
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
          {SIZES.map((size) =>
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

          {SIZES.map((size) =>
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
