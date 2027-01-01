import { Checkbox, Heading, Stack, Text, TextField } from "@paco/ui";
import { useState } from "react";
import * as styles from "./TextFields.css";

const NAME_RULE = "A name cannot contain : or end with a dot";

export const TextFields = () => {
  const [name, setName] = useState("");
  const [blurs, setBlurs] = useState(0);
  const [isNeeded, setIsNeeded] = useState(false);

  const nameErrors = (name.includes(":") || name.endsWith(".")) ? [NAME_RULE] : [];

  return (
    <Stack gap={6}>
      <Heading level={2}>
        Text fields
      </Heading>

      <TextField
        label="Probe"
        data-testid="probe-field"
        onBlur={() => setBlurs((count) => count + 1)}
      />

      <Text data-testid="probe-blurs">{`Blurs: ${blurs}`}</Text>

      <TextField
        label="Required, no asterisk"
        isRequired
        hasAsterisk={false}
      />

      <Checkbox
        isSelected={isNeeded}
        onChange={setIsNeeded}
      >
        Needed
      </Checkbox>

      <TextField
        label="Phone"
        isRequired={isNeeded}
        optionalText="(optional)"
        data-testid="dynamic-field"
      />

      <div className={styles.grid}>
        <TextField
          label="Folder name"
          value={name}
          onChange={setName}
          placeholder="Holidays 2026"
          helpText="Type : or end with a dot to see the error"
          errors={nameErrors}
        />

        <TextField
          label="Password"
          type={"password"}
          isRequired
          helpText="The eye shows and hides it"
        />

        <TextField
          label="Description"
          optionalText="(optional)"
        />

        <TextField
          label="Email"
          type={"email"}
          defaultValue="ann@example"
          errors={["Enter a full address, such as ann@example.com", "This address is already used"]}
        />

        <TextField
          label="Password, invalid"
          type={"password"}
          defaultValue="secret"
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
