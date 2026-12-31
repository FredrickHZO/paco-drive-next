import {
  Heading,
  Icon,
  type IconName,
  type IconSize,
  Stack,
  Text,
} from "@paco/ui";
import * as styles from "./Icons.css";

const NAMES: IconName[] = [
  "archive",
  "arrow-down",
  "arrow-up",
  "audio",
  "check",
  "chevron-down",
  "chevron-left",
  "chevron-right",
  "chevron-up",
  "close",
  "copy",
  "download",
  "eye",
  "eye-off",
  "file",
  "filter",
  "folder",
  "grid",
  "home",
  "image",
  "info",
  "link",
  "list",
  "lock",
  "menu",
  "minus",
  "more",
  "move",
  "new-folder",
  "offline",
  "pause",
  "play",
  "plus",
  "rename",
  "retry",
  "search",
  "settings",
  "sign-out",
  "sort",
  "transfer",
  "trash",
  "upload",
  "user",
  "video",
  "warning",
];

const SIZES: IconSize[] = ["sm", "md", "lg", "xl"];

export const Icons = () => (
  <Stack gap={6}>
    <Heading level={2}>
      Icons
    </Heading>

    {SIZES.map((size) =>
      <Stack
        key={size}
        gap={3}
      >
        <Text
          size="label"
          tone="secondary"
        >
          {`Icon · ${size}`}
        </Text>

        <div className={styles.grid}>
          {NAMES.map((name) =>
            <Icon
              key={name}
              name={name}
              size={size}
            />
          )}
        </div>
      </Stack>
    )}
  </Stack>
);
