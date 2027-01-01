import { Grid, Heading, Stack, Text } from "@paco/ui";
import * as styles from "./Grids.css";

const SIXTEEN = Array.from({ length: 16 }, (_, index) => index + 1);
const TILES = ["Holidays 2026", "Dolomites", "Christmas", "Documents", "School", "Recipes", "Scans"];
const FILES = Array.from({ length: 12 }, (_, index) => `IMG_${4800 + index}.HEIC`);

export const Grids = () => (
  <Stack gap={6}>
    <Heading level={2}>
      Grids
    </Heading>

    <Text>The page grid: 4 columns on phones, 8 on tablets, 16 from lg</Text>
    <Grid columns={{ sm: 4, md: 8, lg: 16 }} gap={7} data-testid="page">
      {SIXTEEN.map((n) => <div key={n} className={styles.cell}>{n}</div>)}
    </Grid>

    <Text>Side column 3 and content 13 from lg; both full width below</Text>
    <Grid columns={{ sm: 4, md: 8, lg: 16 }} gap={7} data-testid="frame">
      <Grid.Item span={{ sm: "full", lg: 3 }}><div className={styles.accent}>Side column</div></Grid.Item>
      <Grid.Item span={{ sm: "full", lg: 13 }}><div className={styles.accent}>Content, with a name that is far too long to fit its column and must end with an ellipsis instead</div></Grid.Item>
    </Grid>

    <Text>Folder tiles: 1, 3, 4 per row, a hairline apart</Text>
    <Grid columns={{ sm: 1, md: 3, lg: 4 }} gap="hairline" as="ul" data-testid="tiles">
      {TILES.map((name) => <Grid.Item key={name}><div className={styles.cell}>{name}</div></Grid.Item>)}
    </Grid>

    <Text>File grid: 2, 4, 5, 6 per row</Text>
    <Grid columns={{ sm: 2, md: 4, lg: 5, xlg: 6 }} gap={5} data-testid="files">
      {FILES.map((name) => <div key={name} className={styles.cell}>{name}</div>)}
    </Grid>

    <Text>A wide card, 2 of 3 columns on the desktop: on phones the grid has one column, and the card stays in it</Text>
    <Grid columns={{ sm: 1, lg: 3 }} gap={5} data-testid="cards">
      <Grid.Item span={2}><div className={styles.accent}>Wide card</div></Grid.Item>
      <div className={styles.accent}>Narrow card</div>
    </Grid>

    <Text>A grid inside a cell keeps its own columns</Text>
    <Grid columns={{ sm: 1, lg: 2 }} gap={5} data-testid="outer">
      <Grid columns={3} gap={3} data-testid="inner">
        <div className={styles.cell}>a</div>
        <div className={styles.cell}>b</div>
        <div className={styles.cell}>c</div>
      </Grid>
      <div className={styles.cell}>beside</div>
    </Grid>
  </Stack>
);
