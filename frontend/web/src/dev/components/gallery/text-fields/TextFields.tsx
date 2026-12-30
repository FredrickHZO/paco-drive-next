import { useState } from "react";
import { Heading, HeadingLevelEnum, SpaceEnum, Stack, TextField, TextFieldTypeEnum } from "@paco/ui";
import * as styles from "./TextFields.css";

const NAME_RULE = "A name cannot contain : or end with a dot";

export const TextFields = () => {
  const [name, setName] = useState<string | null>(null);

  const nameErrors = name !== null && (name.includes(":") || name.endsWith(".")) ? [NAME_RULE] : [];

  return (
    <Stack gap={SpaceEnum.Step06}>
      <Heading level={HeadingLevelEnum.H2}>
        Text fields
      </Heading>

      <div className={styles.grid}>
        <TextField
          label="Folder name"
          value={name}
          onChange={setName}
          placeholder="Holidays 2026"
          helpText="Type : or end with a dot to see the error"
          isInvalid={nameErrors.length > 0}
          errors={nameErrors}
        />

        <TextField
          label="Password"
          type={TextFieldTypeEnum.Password}
          marking="required"
          helpText="The eye shows and hides it"
        />

        <TextField
          label="Description"
          marking="optional"
          markingText="(optional)"
        />

        <TextField
          label="Email"
          type={TextFieldTypeEnum.Email}
          defaultValue="ann@example"
          isInvalid
          errors={["Enter a full address, such as ann@example.com", "This address is already used"]}
        />

        <TextField
          label="Password, invalid"
          type={TextFieldTypeEnum.Password}
          defaultValue="secret"
          isInvalid
          errors={["At least 12 characters"]}
        />

        <TextField
          label="Disabled"
          defaultValue="Cannot change this"
          helpText="Help text under a disabled field"
          isDisabled
        />

        <TextField
          label="Read only"
          defaultValue="Can select, cannot change"
          isReadOnly
        />

        <TextField placeholder="No label, only a placeholder" />
      </div>
    </Stack>
  );
};
