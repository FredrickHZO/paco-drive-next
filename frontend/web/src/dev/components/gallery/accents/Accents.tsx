import {
  AccentEnum,
  DEFAULT_ACCENT,
  Heading,
  HeadingLevelEnum,
  SpaceEnum,
  Stack,
  Text,
  TextColourEnum,
  TextElementEnum,
  TextSizeEnum,
} from "@paco/ui";
import * as styles from "./Accents.css";

const ROLES = Object.keys(styles.fill[DEFAULT_ACCENT]);

export const Accents = () => (
  <Stack gap={SpaceEnum.Step06}>
    <Heading level={HeadingLevelEnum.H2}>
      Personal accents
    </Heading>

    <table className={styles.table}>
      <thead>
        <tr>
          <td className={styles.cell} />

          {ROLES.map((role) =>
            <th
              key={role}
              className={styles.cell}
            >
              <Text
                as={TextElementEnum.Span}
                size={TextSizeEnum.Label}
                colour={TextColourEnum.Secondary}
              >
                {role}
              </Text>
            </th>
          )}
        </tr>
      </thead>

      <tbody>
        {Object.values(AccentEnum).map((accent) =>
          <tr key={accent}>
            <th className={styles.cell}>
              <Text
                as={TextElementEnum.Span}
                size={TextSizeEnum.BodyCompact}
              >
                {accent}
              </Text>
            </th>

            {Object.entries(styles.fill[accent]).map(([role, className]) =>
              <td
                key={role}
                className={styles.cell}
              >
                <div className={className} />
              </td>
            )}
          </tr>
        )}
      </tbody>
    </table>
  </Stack>
);
